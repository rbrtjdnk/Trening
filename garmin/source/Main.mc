import Toybox.Activity;
import Toybox.Graphics;
import Toybox.Lang;
import Toybox.Timer;
import Toybox.WatchUi;

const GREEN = 0xAAFF00;

class MainView extends WatchUi.View {
    private var _timer as Timer.Timer = new Timer.Timer();

    function initialize() { View.initialize(); }

    function onShow() as Void { _timer.start(method(:tick), 1000, true); }
    function onHide() as Void { _timer.stop(); }
    function tick() as Void { WatchUi.requestUpdate(); }

    function onUpdate(dc as Graphics.Dc) as Void {
        dc.setColor(Graphics.COLOR_WHITE, Graphics.COLOR_BLACK);
        dc.clear();
        if (app().workout.isOpen()) { drawWorkout(dc); } else { drawHome(dc); }
    }

    private function text(dc as Graphics.Dc, y as Float, font as Graphics.FontType, color as Number, s as String) as Void {
        dc.setColor(color, Graphics.COLOR_TRANSPARENT);
        dc.drawText(dc.getWidth() / 2, (dc.getHeight() * y).toNumber(), font, s,
            Graphics.TEXT_JUSTIFY_CENTER | Graphics.TEXT_JUSTIFY_VCENTER);
    }

    private function drawHome(dc as Graphics.Dc) as Void {
        text(dc, 0.22, Graphics.FONT_SMALL, Graphics.COLOR_WHITE, "Tréning");
        text(dc, 0.44, Graphics.FONT_LARGE, GREEN, "START");
        var sync = app().sync;
        if (!sync.connected()) {
            text(dc, 0.70, Graphics.FONT_XTINY, Graphics.COLOR_LT_GRAY, "Bez prepojenia");
        } else if (sync.waiting() > 0) {
            text(dc, 0.70, Graphics.FONT_XTINY, Graphics.COLOR_LT_GRAY, "Na odoslanie: " + sync.waiting());
        }
    }

    private function drawWorkout(dc as Graphics.Dc) as Void {
        var i = Activity.getActivityInfo();
        var ms = i != null && i.timerTime != null ? i.timerTime as Number : 0;
        var hr = i != null && i.currentHeartRate != null ? (i.currentHeartRate as Number).toString() : "--";
        var kcal = i != null && i.calories != null ? i.calories as Number : 0;
        var s = ms / 1000;
        var t = (s / 60 % 60).format("%02d") + ":" + (s % 60).format("%02d");
        if (s >= 3600) { t = (s / 3600) + ":" + t; }
        text(dc, 0.18, Graphics.FONT_TINY, Graphics.COLOR_LT_GRAY, app().workout.isRecording() ? "Tréning" : "Pauza");
        text(dc, 0.42, Graphics.FONT_NUMBER_MEDIUM, Graphics.COLOR_WHITE, t);
        text(dc, 0.66, Graphics.FONT_MEDIUM, GREEN, hr + " tep");
        text(dc, 0.81, Graphics.FONT_TINY, Graphics.COLOR_LT_GRAY, kcal + " kcal");
    }
}

// START spustí tréning, ďalšie START ho zastaví a ponúkne uloženie. Nič iné sa neovláda.
class MainDelegate extends WatchUi.BehaviorDelegate {
    function initialize() { BehaviorDelegate.initialize(); }

    function onKey(e as WatchUi.KeyEvent) as Boolean {
        if (e.getKey() == WatchUi.KEY_ENTER) {
            if (app().workout.isRecording()) { finish(); } else { begin(); }
            return true;
        }
        return false;
    }

    // Dotyk tréning iba spúšťa, aby sa nedal zastaviť omylom.
    function onTap(e as WatchUi.ClickEvent) as Boolean {
        if (!app().workout.isOpen()) { begin(); }
        return true;
    }

    function onBack() as Boolean { return app().workout.isOpen(); }

    private function begin() as Void {
        app().workout.start();
        buzz();
        WatchUi.requestUpdate();
    }

    private function finish() as Void {
        app().workout.pause();
        buzz();
        var m = new WatchUi.Menu2({ :title => "Tréning" });
        m.addItem(new WatchUi.MenuItem(Rez.Strings.Save, null, :save, null));
        m.addItem(new WatchUi.MenuItem(Rez.Strings.Resume, null, :resume, null));
        m.addItem(new WatchUi.MenuItem(Rez.Strings.Discard, null, :discard, null));
        WatchUi.pushView(m, new FinishDelegate(), WatchUi.SLIDE_UP);
    }
}

function buzz() as Void {
    if (Toybox.Attention has :vibrate) {
        Toybox.Attention.vibrate([new Toybox.Attention.VibeProfile(75, 300)]);
    }
}

class FinishDelegate extends WatchUi.Menu2InputDelegate {
    function initialize() { Menu2InputDelegate.initialize(); }

    function onSelect(item as WatchUi.MenuItem) as Void {
        var id = item.getId();
        if (id == :discard) {
            WatchUi.pushView(new WatchUi.Confirmation(WatchUi.loadResource(Rez.Strings.DiscardQ) as String),
                new DiscardDelegate(), WatchUi.SLIDE_LEFT);
            return;
        }
        if (id == :save) { app().workout.save(); } else { app().workout.start(); }
        WatchUi.popView(WatchUi.SLIDE_DOWN);
    }

    // Späť z ponuky = pokračovať v tréningu.
    function onBack() as Void {
        app().workout.start();
        WatchUi.popView(WatchUi.SLIDE_DOWN);
    }
}

class DiscardDelegate extends WatchUi.ConfirmationDelegate {
    function initialize() { ConfirmationDelegate.initialize(); }

    function onResponse(response as WatchUi.Confirm) as Boolean {
        if (response == WatchUi.CONFIRM_YES) {
            app().workout.discard();
            WatchUi.popView(WatchUi.SLIDE_DOWN); // zavrie ponuku pod potvrdením
        }
        return true;
    }
}

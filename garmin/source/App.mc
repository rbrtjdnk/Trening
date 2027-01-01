import Toybox.Application;
import Toybox.Lang;
import Toybox.WatchUi;

class TreningApp extends Application.AppBase {
    var sync as Sync = new Sync();
    var workout as Workout = new Workout();

    function initialize() { AppBase.initialize(); }

    function onStart(state as Dictionary?) as Void { sync.start(); }

    // Keby appku niečo ukončilo počas tréningu, záznam sa uloží.
    function onStop(state as Dictionary?) as Void {
        if (workout.isOpen()) { workout.save(); }
    }

    function onSettingsChanged() as Void { sync.start(); }

    function getInitialView() {
        return [new MainView(), new MainDelegate()];
    }
}

function app() as TreningApp { return Application.getApp() as TreningApp; }

import Toybox.ActivityMonitor;
import Toybox.Application;
import Toybox.Communications;
import Toybox.Lang;
import Toybox.StringUtil;
import Toybox.Time;
import Toybox.WatchUi;

// Výmena dát s appkou Jedlo cez súkromný GitHub repozitár:
//  - zápis denných kalórií, krokov a tréningov do data/garmin/<čas>.json
//  - čítanie dnešného súčtu jedla z data/jedlo/suhrn.txt
class Sync {
    private var _busy as Boolean = false;
    private var _sent as Number = 0; // počet tréningov v práve odosielanej správe
    var failed as Boolean = false;

    function initialize() {}

    function start() as Void {
        if (_busy || token().equals("")) { return; }
        _busy = true;
        push();
    }

    function queueWorkout(json as String) as Void {
        var q = queue();
        q.add(json);
        Application.Storage.setValue("q", q as Array<Application.Storage.ValueType>);
        start();
    }

    // Dnešné jedlo [zjedené, cieľ, bielkoviny, cieľ bielkovín], alebo null.
    function food() as Array<Number>? {
        var s = Application.Storage.getValue("food");
        if (!(s instanceof String)) { return null; }
        var out = [] as Array<Number>;
        var rest = s as String;
        var day = null;
        while (rest.length() > 0) {
            var i = rest.find(";");
            var part = i == null ? rest : rest.substring(0, i) as String;
            rest = i == null ? "" : rest.substring(i + 1, rest.length()) as String;
            if (day == null) {
                day = part;
            } else {
                var n = part.toNumber();
                out.add(n == null ? 0 : n);
            }
        }
        if (out.size() < 4 || day == null || !day.equals(ymd(Time.now()))) { return null; }
        return out;
    }

    private function queue() as Array<String> {
        var q = Application.Storage.getValue("q");
        return q instanceof Array ? q as Array<String> : [] as Array<String>;
    }

    private function prop(key as String) as String {
        var v = Application.Properties.getValue(key);
        return v instanceof String ? v as String : "";
    }

    private function token() as String { return prop("token"); }

    private function url(path as String) as String {
        return "https://api.github.com/repos/" + prop("repo") + "/contents/data/" + path;
    }

    private function push() as Void {
        var now = Time.now();
        var info = ActivityMonitor.getInfo();
        var days = day(now, info.calories, info.steps);
        // Aj posledné dni, aby v prehľade nechýbali dni, keď sa appka neotvorila.
        var hist = ActivityMonitor.getHistory();
        for (var i = 0; i < hist.size(); i++) {
            var h = hist[i];
            if (h.startOfDay != null) { days += "," + day(h.startOfDay as Time.Moment, h.calories, h.steps); }
        }
        var q = queue();
        _sent = q.size();
        var tr = "";
        for (var i = 0; i < q.size(); i++) { tr += (i > 0 ? "," : "") + q[i]; }
        var body = "{\"v\":1,\"ts\":" + now.value() + ",\"days\":[" + days + "],\"tr\":[" + tr + "]}";
        Communications.makeWebRequest(
            url("garmin/" + now.value() + ".json"),
            { "message" => "Garmin", "content" => StringUtil.encodeBase64(body) },
            {
                :method => Communications.HTTP_REQUEST_METHOD_PUT,
                :headers => {
                    "Authorization" => "Bearer " + token(),
                    "Content-Type" => Communications.REQUEST_CONTENT_TYPE_JSON
                },
                :responseType => Communications.HTTP_RESPONSE_CONTENT_TYPE_JSON
            },
            method(:onPushed)
        );
    }

    private function day(m as Time.Moment, kcal as Number?, steps as Number?) as String {
        return "[\"" + ymd(m) + "\"," + (kcal == null ? 0 : kcal) + "," + (steps == null ? 0 : steps) + "]";
    }

    function onPushed(code as Number, data as Dictionary or String or Null) as Void {
        failed = code != 200 && code != 201;
        if (!failed) {
            Application.Storage.setValue("q", queue().slice(_sent, null) as Array<Application.Storage.ValueType>);
        }
        pull();
    }

    private function pull() as Void {
        Communications.makeWebRequest(
            url("jedlo/suhrn.txt"),
            null,
            {
                :method => Communications.HTTP_REQUEST_METHOD_GET,
                :headers => { "Authorization" => "Bearer " + token() },
                :responseType => Communications.HTTP_RESPONSE_CONTENT_TYPE_JSON
            },
            method(:onPulled)
        );
    }

    function onPulled(code as Number, data as Dictionary or String or Null) as Void {
        if (code == 200 && data instanceof Dictionary) {
            var c = (data as Dictionary)["content"];
            if (c instanceof String) {
                // GitHub láme base64 na riadky.
                var s = c as String;
                var nl = s.find("\n");
                if (nl != null) { s = s.substring(0, nl) as String; }
                Application.Storage.setValue("food", StringUtil.convertEncodedString(s, {
                    :fromRepresentation => StringUtil.REPRESENTATION_STRING_BASE64,
                    :toRepresentation => StringUtil.REPRESENTATION_STRING_PLAIN_TEXT
                }) as String);
            }
        }
        _busy = false;
        WatchUi.requestUpdate();
        // Tréning uložený počas odosielania pošli hneď po ňom.
        if (!failed && queue().size() > 0) { start(); }
    }
}

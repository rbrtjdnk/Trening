import Toybox.Application;
import Toybox.Communications;
import Toybox.Lang;
import Toybox.StringUtil;
import Toybox.Time;
import Toybox.WatchUi;

// Po uložení tréningu pošle jeho kalórie, dátum a trvanie do súkromného
// GitHub repozitára (data/garmin/<čas>.json), odkiaľ si ich načíta appka Jedlo.
// Čo sa nepodarí odoslať, počká v hodinkách na ďalšie otvorenie.
class Sync {
    private var _busy as Boolean = false;
    private var _sent as Number = 0; // počet tréningov v práve odosielanej správe
    var failed as Boolean = false;

    function initialize() {}

    function start() as Void {
        if (_busy || !connected() || waiting() == 0) { return; }
        _busy = true;
        push();
    }

    function queueWorkout(json as String) as Void {
        var q = queue();
        q.add(json);
        Application.Storage.setValue("q", q as Array<Application.Storage.ValueType>);
        start();
    }

    function connected() as Boolean { return !token().equals(""); }
    function waiting() as Number { return queue().size(); }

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
        var q = queue();
        _sent = q.size();
        var tr = "";
        for (var i = 0; i < q.size(); i++) { tr += (i > 0 ? "," : "") + q[i]; }
        var body = "{\"v\":1,\"ts\":" + now.value() + ",\"tr\":[" + tr + "]}";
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

    function onPushed(code as Number, data as Dictionary or String or Null) as Void {
        failed = code != 200 && code != 201;
        if (!failed) {
            Application.Storage.setValue("q", queue().slice(_sent, null) as Array<Application.Storage.ValueType>);
        }
        _busy = false;
        WatchUi.requestUpdate();
        // Tréning uložený počas odosielania pošli hneď po ňom.
        if (!failed) { start(); }
    }
}

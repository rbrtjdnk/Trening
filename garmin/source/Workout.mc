import Toybox.Activity;
import Toybox.ActivityRecording;
import Toybox.Lang;
import Toybox.Sensor;
import Toybox.Time;
import Toybox.Time.Gregorian;

// Jeden súvislý silový tréning: žiadne série, kolá ani prestávky.
class Workout {
    private var _session as ActivityRecording.Session?;
    private var _start as Time.Moment?;

    function initialize() {}

    function isOpen() as Boolean { return _session != null; }

    function isRecording() as Boolean {
        var s = _session;
        return s != null && s.isRecording();
    }

    function start() as Void {
        var s = _session;
        if (s == null) {
            Sensor.setEnabledSensors([Sensor.SENSOR_HEARTRATE] as Array<Sensor.SensorType>);
            s = ActivityRecording.createSession({
                :name => "Trening",
                :sport => Activity.SPORT_TRAINING,
                :subSport => Activity.SUB_SPORT_STRENGTH_TRAINING
            });
            _session = s;
            _start = Time.now();
        }
        s.start();
    }

    function pause() as Void {
        var s = _session;
        if (s != null && s.isRecording()) { s.stop(); }
    }

    // Uloží tréning do Garmin Connect a súhrn zaradí na odoslanie do appky Jedlo.
    function save() as Boolean {
        var s = _session;
        if (s == null) { return true; }
        pause();
        var json = summary();
        var ok = s.save();
        if (ok) { app().sync.queueWorkout(json); }
        close();
        return ok;
    }

    function discard() as Void {
        var s = _session;
        if (s != null) { pause(); s.discard(); }
        close();
    }

    private function close() as Void {
        _session = null;
        _start = null;
        Sensor.setEnabledSensors([] as Array<Sensor.SensorType>);
    }

    private function summary() as String {
        var i = Activity.getActivityInfo();
        var start = _start;
        if (start == null) { start = Time.now(); }
        var t = Gregorian.info(start, Time.FORMAT_SHORT);
        var sec = 0;
        var kcal = 0;
        var avg = 0;
        var max = 0;
        if (i != null) {
            if (i.timerTime != null) { sec = (i.timerTime as Number) / 1000; }
            if (i.calories != null) { kcal = i.calories as Number; }
            if (i.averageHeartRate != null) { avg = i.averageHeartRate as Number; }
            if (i.maxHeartRate != null) { max = i.maxHeartRate as Number; }
        }
        return "{\"id\":" + start.value() + ",\"d\":\"" + ymd(start) + "\",\"h\":\""
            + t.hour.format("%02d") + ":" + t.min.format("%02d") + "\",\"s\":" + sec
            + ",\"k\":" + kcal + ",\"ah\":" + avg + ",\"mh\":" + max + "}";
    }
}

function ymd(m as Time.Moment) as String {
    var t = Gregorian.info(m, Time.FORMAT_SHORT);
    return t.year + "-" + (t.month as Number).format("%02d") + "-" + t.day.format("%02d");
}

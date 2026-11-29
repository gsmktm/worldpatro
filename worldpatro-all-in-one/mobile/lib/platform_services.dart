import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:timezone/timezone.dart' as tz;
import 'package:timezone/data/latest.dart' as tzdata;
import 'package:home_widget/home_widget.dart';
// Explicit opt-in only. Native permissions and widget targets must be configured.
class PlatformServices {
 final notifications=FlutterLocalNotificationsPlugin();
 Future<void> initialize() async {tzdata.initializeTimeZones();await notifications.initialize(const InitializationSettings(android:AndroidInitializationSettings('@mipmap/ic_launcher'),iOS:DarwinInitializationSettings(requestAlertPermission:false,requestBadgePermission:false,requestSoundPermission:false)));}
 Future<void> schedule(int id,DateTime instant) async {if(!instant.isAfter(DateTime.now()))throw ArgumentError('Future time required');await notifications.zonedSchedule(id,'WorldPatro','Calendar reminder',tz.TZDateTime.from(instant,tz.UTC),const NotificationDetails(android:AndroidNotificationDetails('patro_reminders','Calendar reminders'),iOS:DarwinNotificationDetails()),androidScheduleMode:AndroidScheduleMode.inexactAllowWhileIdle);}
 Future<void> clear() => notifications.cancelAll();
 Future<void> publishPublicDate(String date,String fetched) async {await HomeWidget.saveWidgetData<String>('public_date',date);await HomeWidget.saveWidgetData<String>('fetched',fetched);await HomeWidget.updateWidget(androidName:'PatroWidget',iOSName:'PatroWidget');}
}
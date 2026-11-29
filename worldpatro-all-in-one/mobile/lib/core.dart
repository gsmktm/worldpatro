import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:sqflite/sqflite.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
const ids=['ad','bs','ns','vs','hijri','hebrew','chinese','tibetan','saka'];
const names=['Gregorian','Bikram Sambat','Nepal Sambat','Vikram Samvat','Hijri (civil)','Hebrew','Chinese','Tibetan','Shaka'];
const nepali=['ईस्वी संवत्','विक्रम संवत्','नेपाल संवत्','हिन्दू विक्रम संवत्','हिजरी','हिब्रू','चिनियाँ','तिब्बती','शक'];
Uri endpoint(String base,String path,{bool debug=false}) {
 final u=Uri.parse(base); if(u.userInfo.isNotEmpty || u.host.isEmpty || (u.scheme!='https' && !(debug && u.scheme=='http' && ['localhost','127.0.0.1','10.0.2.2'].contains(u.host)))) {throw FormatException('HTTPS required');} final target=u.resolve(path); if(target.origin!=u.origin || target.userInfo.isNotEmpty) throw FormatException('Cross-origin request prohibited'); return target;
}
class Api {
 final String base; final bool debug; final http.Client client; final storage=const FlutterSecureStorage();
 Api(this.base,{this.debug=false,http.Client? client}):client=client??http.Client();
 Future<dynamic> call(String path,{String method='GET',Map<String,dynamic>? body,bool private=false}) async {
 final req=http.Request(method,endpoint(base,path,debug:debug))..followRedirects=false;
 req.headers['Content-Type']='application/json'; if(private){final token=await storage.read(key:'session'); if(token==null) throw StateError('Login required'); req.headers['Authorization']='Bearer $token';}
 if(body!=null) req.body=jsonEncode(body); final r=await http.Response.fromStream(await client.send(req).timeout(const Duration(seconds:25))); if(r.statusCode==401 && private) await storage.delete(key:'session'); if(r.statusCode<200||r.statusCode>=300) throw StateError('HTTP ${r.statusCode}'); return jsonDecode(r.body);
 }
 Future<void> login(String username,String password) async {final r=await call('/api/v1/personal/login',method:'POST',body:{'username':username,'password':password});await storage.write(key:'session',value:r['token'] as String);}
 Future<void> logout() async {try{await call('/api/v1/personal/logout',method:'POST',private:true);}finally{await storage.delete(key:'session');}}
}
class PublicCache {
 Future<Database> open() async => openDatabase('${await getDatabasesPath()}/worldpatro_public.db',version:1,onCreate:(d,v)=>d.execute('CREATE TABLE today (id INTEGER PRIMARY KEY, payload TEXT NOT NULL, fetched TEXT NOT NULL)'));
 Future<void> save(Map data) async {final d=await open(); await d.insert('today',{'id':1,'payload':jsonEncode(data),'fetched':DateTime.now().toUtc().toIso8601String()},conflictAlgorithm:ConflictAlgorithm.replace);}
 Future<Map?> read() async {final d=await open();final rows=await d.query('today');if(rows.isEmpty)return null;return {'data':jsonDecode(rows.first['payload'] as String),'fetched':rows.first['fetched']};}
}
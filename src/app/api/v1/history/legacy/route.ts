import {NextRequest,NextResponse} from "next/server";
import {LEGACY_CATEGORIES,LEGACY_ERAS,filterLegacy} from "@/lib/history/nepal-legacy";
import {legacyProgress} from "@/lib/history/legacy-profiles";
export function GET(request:NextRequest){
 const p=request.nextUrl.searchParams,q=p.get("q")||"",category=p.get("category")||"",era=p.get("era")||"",pageRaw=p.get("page")||"1";
 if(q.length>80||(category&&!Object.hasOwn(LEGACY_CATEGORIES,category))||(era&&!Object.hasOwn(LEGACY_ERAS,era))||!(/^[1-9]\d{0,3}$/).test(pageRaw))return NextResponse.json({error:"Invalid filter"},{status:400});
 const rows=filterLegacy(q,category,era),page=Number(pageRaw),pageSize=24;
 return NextResponse.json({records:rows.slice((page-1)*pageSize,page*pageSize),total:rows.length,progress:legacyProgress(),page,pageSize,categories:LEGACY_CATEGORIES,eras:LEGACY_ERAS,coverage:"Initial reference index; not exhaustive. Era tags are broad historical classifications."});
}

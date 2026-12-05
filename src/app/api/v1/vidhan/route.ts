import {NextRequest,NextResponse} from "next/server";
import {listPublishedRecords} from "@/lib/admin/storage";
import {searchVidhan,isVidhanEditorial,VIDHAN_SOURCE_DATE} from "@/lib/vidhan/catalog";
export const dynamic="force-dynamic";
export async function GET(request:NextRequest){
 const query=request.nextUrl.searchParams.get("q")||"";
 if(query.length>80)return NextResponse.json({error:"Search too long."},{status:400});
 const catalog=searchVidhan(query);
 let editorial:{slug:string;title:string;summary:string;body:string;sourceUrl:string;updatedAt:string|null}[]=[];
 let editorialState="available";
 try{
   const q=query.trim().toLowerCase();
   editorial=(await listPublishedRecords("article")).filter(isVidhanEditorial)
    .filter(r=>[r.title,r.summary,r.body].some(v=>v.toLowerCase().includes(q)))
    .map(({slug,title,summary,body,sourceUrl,updatedAt})=>({slug,title,summary,body,sourceUrl,updatedAt}));
 }catch{editorialState="unavailable";}
 return NextResponse.json({catalog,editorial,editorialState,sourceReviewedOn:VIDHAN_SOURCE_DATE,scope:"Cultural education only; local customs vary."},{headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
}

import {NextResponse} from "next/server";
import {getLegacyProfile} from "@/lib/history/legacy-profiles";
export async function GET(_request:Request,{params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 if(!/^[a-z0-9-]{1,80}$/.test(slug))return NextResponse.json({error:"Invalid identifier"},{status:400});
 const profile=getLegacyProfile(slug);
 return profile?NextResponse.json({profile}):NextResponse.json({error:"Not found"},{status:404});
}

import {NextResponse} from "next/server";
import {signCloudinaryUpload} from "@/lib/cloudinary";
import {getAdmin} from "@/lib/admin-auth";
// Signed Cloudinary uploads: authenticated admin_users only.
export async function POST(req:Request){
  const admin=await getAdmin();
  if(!admin) return NextResponse.json({error:"Admin authentication required"},{status:401});
  const b=await req.json().catch(()=>({}));
  const folder=String(b.folder||process.env.CLOUDINARY_UPLOAD_FOLDER||"matig");
  if(!folder.startsWith("matig")) return NextResponse.json({error:"Invalid folder"},{status:400});
  const signed=signCloudinaryUpload(folder);
  if(!signed) return NextResponse.json({error:"Cloudinary not configured"},{status:503});
  return NextResponse.json(signed);
}

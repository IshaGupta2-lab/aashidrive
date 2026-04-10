"use server";
import {Account,Avatars,Client, Databases, Storage} from "node-appwrite";
import { appwriteConfig } from "@/lib/appwrite/config";
import {cookies} from "next/headers";

export const createSessionClient=async()=>{
    const client=new Client()
        .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || "http://localhost/v1")
        .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT || "677bb6dd002f040c02df");

    const session=(await cookies()) .get('appwrite-session');
    if(!session || !session.value) throw new Error('No session');
    client.setSession(session.value);
    
    return {
        get account(){
            return new Account(client);
        },
        get databases(){
            return new Databases(client);
        },
    };
};
export const createAdminClient=async()=>{
    const client=new Client()
     
    .setEndpoint(appwriteConfig.endpointUrl)
    .setProject(appwriteConfig.projectId)
    .setKey(appwriteConfig.secretKey);



    return {
       get account(){
          return new Account(client);
       },
       get databases(){
          return new Databases(client);
       },
       get storage(){
        return new Storage(client);

       },
       get avatars(){
        return new Avatars(client);
       }
    };
};

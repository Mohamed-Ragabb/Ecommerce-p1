import { json } from 'zod';
import { NextRequest, NextResponse } from "next/server"

export async function GET() {

    let res= await fetch ('https://ecommerce.routemisr.com/api/v1/categories')
    let data =await res.json()
    // const data ={
    //     message:"success",
    //     status:200,
    //     users:[
    //     {id :1, age:10,name:'ahmed'},
    //     {id :2, age:33,name:'mojamed'},
    //     {id :3, age:14,name:'ali'},
    //     {id :4, age:19,name:'hamza'},
    // ]}
return NextResponse.json(data);
}
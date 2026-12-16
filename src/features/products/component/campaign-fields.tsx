"use client";
import { useEffect,useState } from 'react';
export default function CampaignFields({source,campaign}:{source:string;campaign:string}){
 const [values,setValues]=useState({source,campaign});
 useEffect(()=>{try{if(localStorage.getItem('bb-analytics-consent')==='yes')setValues({source:source==='website'?sessionStorage.getItem('bb-source')||source:source,campaign:campaign||sessionStorage.getItem('bb-campaign')||''})}catch{}},[source,campaign]);
 return <><input type="hidden" name="source" value={values.source}/><input type="hidden" name="campaign" value={values.campaign}/></>
}

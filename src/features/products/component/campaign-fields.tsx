"use client";
import { useEffect,useState } from 'react';
import { campaignValue } from '@/lib/campaign';
export default function CampaignFields({source,campaign}:{source:string;campaign:string}){
 const [values,setValues]=useState({source,campaign});
 useEffect(()=>{const q=new URLSearchParams(window.location.search);let s=campaignValue(q.get('utm_source'),40)||source,c=campaignValue(q.get('utm_campaign'))||campaign;try{if(localStorage.getItem('bb-analytics-consent')==='yes'){if(s==='website')s=campaignValue(sessionStorage.getItem('bb-source'),40)||s;if(!c)c=campaignValue(sessionStorage.getItem('bb-campaign'))||c;}}catch{}setValues({source:s,campaign:c});},[source,campaign]);
 return <><input type="hidden" name="source" value={values.source}/><input type="hidden" name="campaign" value={values.campaign}/></>
}

export function checkSms(text) {
 const rules=[[/bankid|passord|engangskode/i,"Ber om eller omtaler sensitive opplysninger"],[/haster|umiddelbart|sperret|innen \d+/i,"Tidspress eller trussel"],[/https?:\/\//i,"Inneholder en lenke"],[/betal|gebyr|refusjon/i,"Betaling eller refusjon omtales"]];
 return rules.filter(([r])=>r.test(text)).map(([,label])=>label);
}
export function checkUrl(text) {
 const u=new URL(text);
 if(!["https:","http:"].includes(u.protocol)) throw Error("Kun HTTP og HTTPS støttes");
 const flags=[];
 if(u.protocol==="http:") flags.push("Ingen HTTPS");
 if(u.username||u.password) flags.push("Brukerinformasjon skjult i URL");
 if(u.hostname.includes("xn--")) flags.push("Internasjonalisert domenenavn – kontroller stavemåten");
 if(/^\d+\.\d+\.\d+\.\d+$/.test(u.hostname)||u.hostname.includes(":")) flags.push("IP-adresse i stedet for domenenavn");
 return {host:u.hostname,flags};
}
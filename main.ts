let{readFileSync:r,readdirSync:d,writeFileSync:w}=require("fs"),p="/input/",i=d(p)[0]
w(`/output/${i.slice(0,-2)}out`,(r(p+i)+"").replace(/\d+\n|(.)\1*/g,(m,c)=>m.length+c||""))

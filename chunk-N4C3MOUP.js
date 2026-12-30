var s=/^[a-z0-9-]+~[a-z0-9-]+$/,r=(e,n)=>`${e}~${n}`,i=(e,n)=>[...new Set(e.filter(t=>typeof t=="string"&&s.test(t)))].slice(0,n);export{r as a,i as b};

function math(tex,display=true){
 const value=temml.renderToString(tex.trim(),{displayMode:display,throwOnError:true,annotate:true});
 return display?`<div class="typeset" tabindex="0">${value}</div>`:value;
}
function mechanicsHTML(section){
 const safe=v=>v.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
 const inline=s=>s.split(/(\\\([\s\S]*?\\\))/g).map(v=>v.startsWith("\\(")?math(v.slice(2,-2),false):safe(v).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>")).join("");
 const figs={0:FIG.supports,4:FIG.tensile,7:FIG.beam,8:()=>extraFigure("beamstress")+FIG.beam(),11:FIG.mohr};
 let s=MECHANICS_TEXT[section].replace(/^The distinction between.*remembering:$/m,"Compare the three quantities by their units and use.").replace(/### \*\*Effect of rotating the beam by 90°\*\*[\s\S]*?(?=## \*\*Important scaling relationships)/,"Rotating the section halves the maximum bending stress and reduces travel by 75%, with the same material and mass.\n\n");
 if(section===8)s=s.replace(/## \*\*Common maximum beam deflection equations\*\*[\s\S]*?(?=## \*\*Transverse shear stress)/,"");
 let blocks=s.trim().split(/\n\s*\n/);
 let attachAt={0:"Common support conditions",4:"Regions of the stress-strain curve",7:"Shear force and bending moment diagrams",8:"Beam bending and deflection",11:"Mohr's circle"};
 let used=false;
 function renderBlock(b){
  if(/^\\\[/.test(b))return [...b.matchAll(/\\\[([\s\S]*?)\\\]/g)].map(m=>math(m[1])).join("");
  if(/^\\\(/.test(b)&&b.endsWith("\\)")&&!b.replace(/\\\([\s\S]*?\\\)/g,"").trim())return [...b.matchAll(/\\\(([\s\S]*?)\\\)/g)].map(m=>math(m[1])).join("");
  if(/^#+ /.test(b)){let title=b.replace(/^#+ /,"").replaceAll("**","");let out=`<h3>${inline(title)}</h3>`;if(figs[section]&&!used&&title.toLowerCase().includes(attachAt[section].toLowerCase())){used=true;out+=figs[section]()}return out}
  if(/^\|/.test(b)){let rows=b.split("\n").filter(l=>l.startsWith("|")&&!/^\|[\s:-]+\|/.test(l));return '<div class="tablebox"><table>'+rows.map((row,i)=>"<tr>"+row.slice(1,-1).split("|").map(v=>`<${i?"td":"th"}>${inline(v.trim())}</${i?"td":"th"}>`).join("")+"</tr>").join("")+'</table></div>'}
  if(/^(?:- |\d+\. )/.test(b)){let tag=b.startsWith("-")?"ul":"ol";return `<${tag}>`+b.split("\n").map(l=>"<li>"+inline(l.replace(/^(?:- |\d+\. )/,""))+"</li>").join("")+`</${tag}>`}
  return "<p>"+inline(b)+"</p>";
 }
 let out=blocks.map(renderBlock).join("");if(figs[section]&&!used)out=figs[section]()+out;
 return out;
}

/** Yoruba names and what they say. Common meanings only. Families may read a name in their own way. */
const T=`Abíọ́dún|Born during a festival
Abíọ́lá|Born into wealth
Adébáyọ̀|The crown met joy
Adébọ́lá|The crown met wealth
Adéọlá|Crown of honour
Adéwálé|The crown has come home
Afọlábí|Born with honour
Àjàyí|Born facing down
Akínwálé|The brave one has come home
Àlàbá|The child born after Ìdòwú
Àńjọláolúwa|We are enjoying God's wealth
Ayọ̀|Joy
Ayọ̀délé|Joy has come home
Ayọ̀mídé|My joy has come
Babátúndé|Father has come back
Bọ́láńlé|Met wealth at home
Bùkọ́lá|Add to wealth
Dámiláre|Has proved me right
Dámilọ́lá|Has blessed me with wealth
Ẹniọlá|A person of honour
Fọlákẹ́|Cared for with honour
Fọláṣadé|Uses honour as a crown
Fúnmiláyọ̀|Give me joy
Ìdòwú|The child born after twins
Ìfẹ́|Love
Ìfẹ́olúwa|The love of God
Ìrètí|Hope
Kẹ́hìndé|The twin who came second
Kọ́láwọlé|Bring wealth into the house
Mofẹ́olúwa|I want God
Ọláolúwa|The wealth of God
Ọlámídé|My wealth has come
Olúmídé|My lord has come
Olúṣẹ́gun|God has won
Olúwadámiláre|God has proved me right
Olúwaṣeun|Thank you, Lord
Olúwatóbi|God is great
Ọmọlará|Children are family
Ọpẹ́yẹmí|I should give thanks
Rótìmí|Stay with me
Ṣadé|Makes a crown
Ṣẹ́gun|Has won
Táíwò|The twin who came first to taste the world
Témiládé|The crown is mine
Tèmítọ́pẹ́|Mine is worth giving thanks
Títílayọ̀|Joy for ever
Tóbi|Is great
Tọ́pẹ́|Worth giving thanks
Wálé|Come home
Yétúndé|Mother has come back`;
export const plain=t=>t.normalize('NFD').replace(/[^A-Za-z]/g,'').toLowerCase();
export const NAMES=T.split('\n').map(l=>l.split('|'));const BY=new Map(NAMES.map(n=>[plain(n[0]),n]));for(const[k,v]of[['sheun','oluwaseun'],['seun','oluwaseun'],['folasade','folasade'],['shade','sade'],['taiye','taiwo'],['ife','ife'],['funmilayo','funmilayo'],['segun','olusegun']])if(!BY.has(k)&&BY.has(v))BY.set(k,BY.get(v));
export const find=t=>BY.get(plain(t));

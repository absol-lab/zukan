'use strict';
/* Virtual atelier: production judgement + evaluation loop (2026-12-22 redesign).
 * A painting is not a fixed command list. The builder lays broad planes,
 * renders the actual canvas, measures it against the intended value/colour
 * field at several resolutions, finds the worst pictorial problems, and
 * answers them with material corrections (opaque plane / transparent glaze /
 * scumble / soft sfumato). Every event records intention, material class,
 * hand speed and the evaluation that caused it.
 * Mona Lisa: portrait 53.4x79.4cm ratio, face as turning planes, thin
 * transparent layers for sfumato/glaze. Contemporary: original painting
 * from favourite-artist principles (ground-first dull tone, ecru light,
 * ultramarine scatter, line/plane return, chance kept).
 */
(function (global) {
  const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
  const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const hex=c=>'#'+c.map(v=>('0'+Math.round(clamp(v,0,1)*255).toString(16)).slice(-2)).join('');
  const mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
  const gauss=(x,y,cx,cy,rx,ry)=>Math.exp(-(((x-cx)/rx)**2+((y-cy)/ry)**2));

  const MOTIFS={
    mona:{w:352,h:524,label:'モナ・リザ',sub:'縦長53.4×79.4cm比 ・ 地、下描き、面、明暗、スフマート、グレーズ'},
    contemporary:{w:352,h:440,label:'現代絵画',sub:'お気に入り作家の原理から ・ 地、色面、線と面、偶然を拾う'},
  };
  const STAGES=[
    {id:'ground',label:'1 地を作る'},{id:'shapes',label:'2 大きな色を置く'},
    {id:'value',label:'3 明暗を決める'},{id:'wet',label:'4 見て直す'},
    {id:'finish',label:'5 乾かして仕上げる'}];

  // ---------- intended fields (painter's intention, not a traced image) ----------
  // Measured reference field: Mona Lisa (Leonardo, Louvre INV 779, oil on
  // poplar 79.4x53.4cm). Colour planes measured from the public-domain
  // C2RMF photograph at 64x95, median-smoothed; landmarks measured on the
  // reference. Strokes are still laid by the paint engine - nothing is pasted.
  const MONA_LM={headTop:[.487,.098],eyeL:[.403,.230],eyeR:[.503,.230],nose:[.447,.292],
    mouth:[.450,.313],chin:[.468,.358],shoulderL:[.247,.513],shoulderR:[.798,.495],
    hands:[.395,.835],fingertips:[.554,.871],hairL:[.315,.300],hairR:[.690,.320],
    jawL:[.390,.335],jawR:[.560,.328],neckL:[.445,.400],neckR:[.560,.395],
    chest:[.465,.520],elbowL:[.075,.715],wrist:[.295,.765],lowerFingers:[.270,.920],
    forearmR:[.680,.845],drapeA:[.600,.465],drapeB:[.960,.545]};
  const MONA_GRID_B64='XG5RUW1OSmxLSmpHTmtHUGxJTGtMUGxLTmpGTWpFT21ITm1LTWlFTWlASGc+SGhAR2U/R2VDSWdITWtFTm1AU21CTmtFSmhDUGtGWXBIXHRFW3JHXHNJWnFDWHBFWXNMV3JMUm1DUGlAUmo/UWs/TGlASmg+T2o9U2w9T2Y5TWQ5TmMzS2M1R2I3R18zRF43Q2M9QmI7PmI8P2ZDPmZEPWREP2ZCQGhEPGU/QGdDQmhIQGFDQF9AP2FCSGVFT11FZ3hWZXhSY3hQZHVLZXVGZXVJYntTYnpRYnVKYnVJYHVJYndMZXpMZn1OZXlIYnZGXXRHXXJEXHFFYHVIYndJXnRJXXRLXnNLX3FHZnRHZHdMYXdOYXVMXnZOYHlRZHtQY3pRX3hQWHROWnZRY3pMYndGXXRFXnVFXHVGWXNDWnFCXHFBW29BWnBCV25DV25CV25CV21CVW5FVnNIVnFIV3FJVnRLU3VTUXRTVXZTWHhWVnVWVHVWVnhWXnpUW3BNcX9ZbX1UbnxQb3pLbHhHbHhGbHxNanxNaHZGaHVDaXhHbHxJbX1MbH5QaXpOaXhJaXlHZnVEZnVDZ3ZFZndHZndJaHpNaXtObXdEbnRCbHZFa3pIaXdIZ3dMaHlObX9ObX5Ran1SZ3tQZXpPZ3pKanlFaXhEaXlGZndFaHhEZndHZHRFZHJDY3JDY3VIZXdIZnhJZXZHZndJZXdJYXRJZXdNaXlNanlOanpMantOa31UbH5SbIBWbINfb4JXZXNKc4FUdYBOc31IcHxKbXlGbnpDbnpGbXlGbHhGanhHbXtKcH5Lb3tKanZGandIa3hHaXZGZXREaHVEanZDaXVBandDbHtHbHpIcXtEcXdDcXhAcHlAbXlGbHlKbHpKbX1LbX1KantManxPanxOa3xMbXtIbXxLbX9NbH1Mbn1JbHlFaXZFaXdHaXdGbXpGbXpGbXpGbXlFbHpJaXhKZ3dIaXpNbH9Ubn1NcH1IcX9OcoFQcn9NcYBQcIFVcX1OaXNNdYFReoJNdoBNdIFRdH9KdIFKc39KcnxHb3pIb3pJcX1KcHxJcHtIcHtHcXxKbXdFaXREanVDbHZDbnhDbXlEbntIb3xIb3xHcXxIcXhFdHxDd35Fc35LcH1OcH1LcYBNcH9Pb35Obn5Pb35NcHxLcX1KcX9OcYJRcIJRc4JQc4BOc35LcX5NcHxLcXxHcn1Hcn1Jc31Jc31KcHxNbn1OcYJVdYZadIJUdYFRdYNSdoVVd4VUeYZTeoRSdn1MaXNOd35KfYZSeoZWdYNTd4RReYdTdoRRdYJPc4FPdINSdoRTeIRQdoFMdoFOc4BRcHxMcXxLcXpHcntHcX1Kb31LcX9NdX9KeINMdX5LdHpHdH1Jd4FLeYVQeIRReIZSeIdWd4VWdYJTcn1Pc31Ncn1Mcn1NdIBOc4FQdINTd4ZUeIRRd4JQdn9QdH5PdX5Md4FPdoFSd4BPdoBOc4BSdIRXeIlbfIpbeodZdYRZdoNWeIVVeodXfIlXf4tYfYZUbXhSeX5KfIZVe4dVeIVUeIVTeIZReIROeYVQe4hUeolZeolafotYfYhSeoRNeYJPeIFNeINQeIFNd4BNdYFPdIFRd4NQe4NNfYdQe4JNe31IeH9MeoNRfYVRfIdVfYhXfohZgo1bf4lbe4RWeYJSdoBQdYBSdYJSdoRTeYlbe4xefIlYeYVUeYJReYJQe4RTeoRWeoNUe4JPe4NUeYNWeohbeopee4hbe4hceYddeoZZe4VVe4ZVfopZgIxagYtXcXxTfoNMf4tbe4dXeYRSeIJOfIVOgIhOfoZOfYpYfY1efolYfolXgIxZgotXgotZgYlUf4ZOf4ZQfoZSfIZQfIZQgIlRgYpSgYhQgYRKf4FLfoNRf4ZVfoVYf4ldgYlXg4pZg41ghI5fgYpafoZUe4JSeoRUeoZXfIpZfY1gfo1ffoxafIhVe4RSfIRQfodTfIVUfINRfoVSf4ZWfYZXfYhafoxhfYlcfolcgYtdgYtZgIhUgYlVg45dg45fhI5dd39XhItThJFef4lWfodSf4hSg4xUhI1Ug41XgY5dgYtZgIhUgIlWgYtZgoxZgotZg4tXhIxRho1RhItRg4lPg4lNhIxRg4tThoxRh4pNhYdOh4lTiI1Yho5chYlWgH5KfHhHe3hIfn5Ng4VQhYpTgolUeoRVfIVWf4pZgItZgo1Xgo1WfohTfYRPf4NLf4VOf4dUf4RRfoRSf4hXf4lZf4lago1fg4tZg4xbh5Beho5YhYtRhYtRh45Zh5JgiJRjeoJZhItYhZJhgYxZho9ZiZNch5NghY5XhI1Vh45VhoxUg4lVhIpXhIpXhItWhYtWh49ZiZFbipJahoxUhIpQhopQhoxUho1Wh4xUh4xXjIxVkpFUg3lAcFktYUIgUzMaTS4cTC0cSi0cUTghXkkpbWY7gIVRgopVf4hXg4xYhY9WhY5ZgIhXf4VRgYVOgIROg4lWgohWgYhagYtdgYxag4taiJBdio5ZipFei5RhiZFciI5UhotTipBai5RfipZjfIRXgYpbg5Rpg5BfhpBbiZRhh5JhhItVh4xTi5FVi5BYiI1YiI1YiY1Wio1XjJFbkJVfj5ZfjpRdjZNbjJJZjpRXjZJVjZJajJBYkJNbj4tRc1wqXjkTa0AWYzwZUzIaSy0bRCkcOyMZNh4YPh8UPx0SSTIfdW89iZBWg4xZh5BbhY5ahItUg4lTgolVgohUhIxZhI1dhI9gh5Jkh49YiI5WjZJajpBZkZRckpdgjpRcjZJYjJBXi5NcjZdij5ljhIpYg4pbiZRlh5FehY1ZhZBeiJFfiZBajpJZkpdekZRbjZFZjZJdjpJejpRgkJZjkpdgkJZdj5Naj5Rbk5dblJlYk5dZkJdhkpdgkItPcVYmZUEXcUkZflQccUoeZUAdWzocTzEbQSgZMyAZLBsXMhsVLRIQKRISaWE3jpVYipBbipNgiJBdho5ag4pWg4pWho5dhZFhiJNljZdnjZVfjpRZkZRZkpNYk5RYkZZckJRbkJRakJVbjpNfkJhkk5peipBdgodXiZBhiJJijZVjjJVhj5dikphhlJhglJljkphmkZdjkpZgkpZik5hllJlmlZpkk5hikZVgkpZdlppdlJlelJlhk5pnlZhjb1QqYj4ZdU8eh10jkmoogFkkc0wgY0AdUjMcSCwbPCMZLhoYJRUWJRUWJREWHg0Tb2k+lJlcjZVii5Vih49cho5Zh45aho5ch5JhipVljpdkj5dklZtkmZtel5hclpddkpVbk5VbkZRZkZVfj5RekplmlJtjjJJfg4VWiY5fjJVllZ5slp9slpxll51nlp1plJljkZlok5lilpdclpZdl5pkmZ1nmp1ll5pjlJhjlZdgmJxhmZ1kl51smqFwf3JEYz4bj2susIo/w51Jx6FKvJZBroc2m3MrdEwfUjIdQSccNB4cKBYZIhIZJRQZGwwYJxYbhIJNjpdjjJVijJhmjZZjjZVgi5NfjJZkjpZmkZlmlpxlmp9nmZxjmJlgmJphlpZclZVblJZak5VelJZelp1nl51njJFgh4dWi49ejZJfkppmlp5rlZtllp5smZ9qmJxjlptjl5phmppdm5thnJ5mnaBonJ1lmZpimZtim51gnp9hn6JrmqJ1kZFhZEYjkWosyKJK2bRf37le4Llb3LRVzqZJvpc9oXgreU8fVDMcPCIcLBcaIhEZIhEZIhIcEwUVRTcmk5pgjplojpprkJlokZpmk5pklJtllZ1nlp5qmZ9mmZxlmZ1mmJxmmJxmlpljlJVelZVblphgmJhemZ1mmp9lkpRkjY1ZlJdhk5hgkZlkk5lhlpphl55rnKBqnqNrnqJqn6Blnp9knqBmoaFnoaJmn6BmnqBqn6Jon59in6BnnaJynKJybVw4ZkEeupI/2bRe4b1n5cBj5sBh5b1f3LRUzqZIt483kmgja0UdSSsaNR0XJxIWHg8ZHg8ZGw8ZHAwUeHdNlaBsjpdmjphok5tol55rmZ9qm6JrmqFsmJ5nmZ5pn6NsoKNunqJvm59qmZlhmphdmZhdmppcnqFpnaNvk5drjI9YmZ9mm6FonKRslJxol5xknqJppKhxo6l3o6lzpKduo6VrpKVrpaVooqNnn6JroKVwoaVun59nn6JwoKd9lZFgSy8fc08nxJtF27Re4bph4Lpf471h5Lxc3bVUz6dKupE4m3Eme1MgWTgePiIZMhgYIhEaHA8bHA8aEgQSSUIwlJ1mipFcjJRilZpklZlhmZ5nm6NsmaBsmZ1onJ9poqRqpKdwpKdyoqNroKBln55hnZpenJxgoqRvoad1lZhrfYJSk5xpmKBroKRumKBqkZddm59npKh2oah5pqt4qax2q61zqqxzp6ZroaFooKJso6dwoqNqoaFmpalxo6Rvf2g5SSUcf1gpxJxH169a3LNZ27JY3bRa3LVZ1q1SxZxDto04p30vkGgldk8iTy8dLRYZJBEaHg8bGQ0ZEwcVKB0eb3tPfIVRhotXh4tVhY1Yj5hik55ll51km51nnZ9noqJnoqRqpalvpqdrpaNloaFjnpxgnZ1joqZxo6hvl5lnc3VKg4xdiJJhkZdhi5Fff4NRjpJcoKVxpal1qatwoqRmpqZnrq5yq6txo6RvoqRwpqp0pqhuqqpsrrBzmI5TYTsiRSMgkmovxZ1O0KlZ17Bb3LRa27Nb2bJd1a1UyaFKvpZDto09qoE1lW0uZEAhMBgaJhMbIBAbGw4aFgsYGg4aVl08bXVDc3ZEcndHeoVWiJNgiJZfiJRfl5pjoqFlpqdspqZqpadpp6hqpaVipqRinp1hlppjoKRupKhwk5ZnbG1De35Qcn5SbXZNf39Ne3tJfH5Nj5NenJpfm5dVkZBRjJFWnqBlqKhyqat7q6x7rq95r7B2tLJzs7FuinpEUCsiQCEknHU3yqJSz6ZU165Y2rJa3LRd2bBVy6BHw5tHwppGu5NDroc8lnAyZUEiNBscIxIeHQ8eHRAeHRAcFwoaSks0XGM7ZGg+aXBFcHxRcoJWeYxZdIZXjJNfpqVop6drp6dnqKdmqqprq6pmpqJdl5ZYi5BbkZpqjJdodn9dSUc2ZWZCYmxIW2NEb3FIeHhNeXhMf35Nf39NgoBLgYBKeH9NdIBUfYRYmJllra94rK53rq51tbF2pqZpdmU7TS4lQSMmj2c4upBFr4Q+u49B1KhO1KhOrIA4jWEqn3Qxonk1lGswhF0seVMoYj4gNxwbJxMhHhEhHhEgHxEeGw0cOzktSlY5Vl88ZW9GaXhQY3hSaYBXaHpUfIVTm5tcqKZmqqhlsKphtLJws7FupKBek5RaiY5dfIxkdoZhbnpaPTczUFE9WGJGV2JHZ2xLcXJLdXdMeXpOcHBIcm5CbW1CZmpEaGtGd3hKdnpNl5xqqrB6ra57q6p1j5RjZFQ3UzAmTisoaUMtiV8yhlosilwrwpVBv5NAe1Eoh1wqlmksdkokZj4iXDcheFAob0gkPiIcLBUhJBMjHBAiHhEgHQ0eMy8rSVU8R1Q7TFtAWm1NXnNRWnFSU2dMcHtPkZRVraplraporapksK9vrKpspJ9fmJZciJBffo9nhI9peYFlOzY2T1A/WmRIX2lJZm1NaG5LcHRMbW9Ka2pEcG5EZGZBW2FDaGdCeXdJcXZLlplmpKVukI9gkZdmj5ZjYks2TCIfSSclhVw0qH0/nG4zmWkvyJxHuY9DhlwtsIQ6uos6kmUrjmUvpnw6rYQ8gFcpQCMeKxUhJhMiHA8hIBIfHQ4fMCoqRlI5Q1A5R1ZATGFIUGVJUmRJT2NJXm9OiI5Xrqtoq6ttqapsqalxpKFnn5lVlZJVf4hYhJNpjJRoeX9iPjY0UFI/XGNGX2dJY3BRYG5Na3FLZ2tEZ2lBaWpCV1s9V10/XmI+Y2Y/X2M+g4FNhntHZ2U+aXBMfn5RYEMuRRscRCEetYY/0KVRxJpHw5hE0KZMvZJCnnQ0wJVAzaNHyaBIx5xIyp5HtYk7e1MmOR0cJhQgIxQiGxAgIBIdIRAdJyEkQEgzQk40S1k9VGVGTmFFTGBET2NGVmhHc39Vo6VoqKlspqZqoqFnnp1inptclJJXgIZZgY1nho9keIBlR0A3VVpDX19GXV9HVmVNWmxNXmpIXGI/XmA6Vlk3UlY4WF07UFY5T1Y6T1E4VVM1Y1o4ZGA7U1U7Y1g5X0UtQRscPhwcsYI42KtV2LBb06tV06tVwJdIroQ/zaJK37Za4rhe261RwpQ+oHQxaUIhMRkbJhUfJhYiIBQhHhQgIRMgKB8kSVE7TFU6UFk6UmFESV1FSFxFRlpESlxAW2xMhpBfoJ5goJxgnZpcnppcm5lgjY9chopehItkfoZeeIBlVE47XV9CTks7UlY+UFlDUVtFV2FDVFg7W14+Wl0+UVc5Ulo7SlE2SU43S003T0w1Uk04VFE2S0s2UEUwUzMnTSEdPRgamWwy2KpT1qxa0KhW1K1dwJdOrIRCyZ1N2KtV2KtVzqBLsIQ5i2ArWTUdLxgbKBcfKhoiJhkjHhUhHxMgJxwhTFM7Ulw/X2hHZnROYnROYnZSYXhSZ3pTa39We4hZjZFck5JbkpBXjYlThoRRhYRTh4dYhIhce4BYbnFZVU49VlM9Qj01R0k5TlZBTVA/UldAU1Y8WV0/XmNCWV4/VFo8TVI4SU42TVA3Uk82UEszS0kyREExQjMqSScjSyAcNRQbf1Iq0KBO0qVTyZ1M1KtZvpNJong5wpZJ1ahSz6JNvZFEmnA0eVAnTiwbLhgaKRggKhkiJxciHhUhHRMgJBggMjUrPUUzRUs4TllCTmBGTGNLTmVNWW5RZnpXc4NZdoZaeIRWbnpSaHJOXWVIaG1KcXtTZXNUYWlNV1tPTUc8UE06QT80RUI2TVVBTFU9T1Q8U1c9U1U6UlQ4VVs9WmBBU1g7TlQ7TlI5UE82Uk00S0o0QUAyPzEpQyUiQRsdMBIdXzcis4I9x5lIzqBJuIpBgFQrckgltYpD06ZQv5NFp346imEubkclSyoaMBkaKBceJxkjJBgiHxkkGxUjJBoiLiwnNTsvO0AyPEM2PUk8PU5APk4+QFFBSVlEVWVIU2VJVWZJVmdLWWZKTVtFTVZES1RFTFZDVV1JWV1QQTs1Pz4zPTwzQT00Sk07TFY9TlQ8VFQ7VVI3UE42TVE5V1w/UlQ6TlI8UlA6U084Tkw0SkgzREIxPTAoOyMjPBseNhYdTSkgnW4zsoQ90aRKvI5BfE8ohVsvpn08sIU9sIY/oHc4iV8tcEkmSigZLxcYKBYcKBkhJRkiIBciGxYjJBokMy4pOkIxPUY1PEc4PUk6Pko7P0k5Q089Q1A8QU47RVM/S1xFV2VKWGNIVF1FT1dGTlNCUlM/WlxHYGFSNjAvPjovQT40Qz81Tk89UFY+T1I7Uk44V1E3VVQ6UVM9UVQ9UE85UU04Uk04Uk02TUkyR0UxREUyQDYrPyYmSCIfQhwePh0flWYxsYQ9t4k9wpA/qHU0lGYvkGYwqX05tIpCoXk5hlssakQkRiYaMBgZKhYdKhggJhghHxQgGxQjJRokMywpP0YzRUo1Qkw6Qkw9QU08Qkw6RU88RVI9RlZBTV5HWWZIXmlKV2JIUFlDS1BBT09BUlJCV1pJXF1SPjgxRT8wPjwxR0Q3U1I9UVA6Uk84VVE5WFI5VlQ6UFA4S0s1Skc0S0k2TEo1SkgzTUkzSko0Sk01SD4tRywnRyAfPxkdMhQfYToktIQ8xJhKwZNDqHUylWgwnXE0rII9q4I/lGsydk4nXDgiQiMaMBkbKxggLBkhJhYgGxIfGxMhJhskNSooQ0YyRUo1RU45RlA+Q1FARVRDSFVDSVdDSllFTV9MUF9JTVlCTVZCSlNCTFNDT1JBT1NDVV1NXF9WNzEtQTksQTssR0Q0T0o6UEw4U042VVA3U0s2UEgzTEYyS0g0S0s4SUw5TE46TlE6UFI5U1Q6V1c7UkQuSTAnPRwgOBUcORgeMxYfbUMlu41ByqBPwJREroI+ong4oHc3lmwyd08mYjwgVTIfPB8YLBcaKRgfJhggIhUfHBIdHBQgJxwjOislSkszR044Sk86Tlg+UVo+S1Y9Q1A/RVJCRlNCR1NDRU4+Rkw6SlFAS1ZFU1tLU1VDTlVFVF5LWVtNNC0tOTErQjksQTouQz0zSEQ1UVA5VVM7T0s3TEUyTEUxTEgzTEk0Tk05UFE8UVM9U1c/U1Y8Wlw+W0wyTjMnQSEiQhocRB0bORsfMhccckgmzp9L3K9TvZFEo3g3jGIuc0olYjsfWzYeSCodMxsaLRcaKRUbJxcfJRYeIRMcIBYhJxwjNyUjR0k0TlY9U1Y7XWE/XF89Tlc7SVI+RlNDRVdHRlhGRVNCSVRATFhFTVdHTldKTFFETVJEV1pJUlJGMSouNi8uPzksQT0sPz4tOjYsSEg3UFM8Tk45Sko1SEUxRkMxRkQzSUg2Sko5TE49UFZBWV5EZWlIXVg7Ry0mRyMhQBodPRkcMxYcMRgcMxodbUcqmGsyil8tdU4oYz0iXTcgVTMgRSkePiUfOSEcLhgZKhYaKBYcJxgfIBQdHRYhIxohKx8hPkQ1SVM8Sk85TVg/Tl1ER1ZBSlQ+SlI9SFVASVZCRE08RE08TFdETlhIVV5OUFhKUFVJWlxLUlNJMSovODEvQDstREMtOj4uPTsvSEMzUlE7T1A7TU46SUo3R0o3S046UFU9U1dBVlxFXGRHZ25Ob3VTZ2hISDInPx8hOBgdNhYcLxMbLBQaMRocMh0gRykgVDEhUzEiUDEhSy4hQigfQykfSC0gRywdPyQbMRoaKRYaJRYdHRUcHxUeIxgfIhohMTkwQEk2QEg2QVA9RVZAQlI7Qkw6RUk4Rks5R0k5Q0Y3Q0U4SE4/TFtHVl9IVmBLVWFQV15QTlBIMioyNzIyPDgvODgtLzQtQ0E0RUAzTks4UVJDTlRGTFRFUFpIU1xJV2FNXWhRZG9Va3RVa3JSaG5QZmxMT0IyOR8jOhsfOxkcNhgdMRccMhwcMx4fSi4jdE8oZUUpVjkmTjIhUjQfWDghXT4jYkIiVzcePB8YLRYZJRMaIBQbIhceJBcfIxggNDYsQUwyQE04QVA9SlM5S1M2Rk42REs4SE46Q0g3QUQ4Rkk7R0s9SU8+TU89SlBDVGBRYGRPU01ENSszODI0OzgyOzswMzUtOTcwQD8zT0w5UVJBVFxKWV9IXGRLXmdPYGtTYGpVYmtVZW9XZm9TaGxLZmpJV1I9PiIkPh4gPx0eORkbNBsdNR8eNSAfTTMjmHU5kW43elcqbUoka0gjbUsieVUnfFooakcfSicXNhgWKhQYIRMbIxYbKBgcIBMdMC8oRk43TFY+WWFAWWA9Vl4/VF0/T1tBUl1DUVxDVFxDX2BAZWVCYl4/VVQ/VFZHX2JPcGlJYVZFNS00Pjo3REU5Rkg5Rkg6R0k6UVRBU1VAV1tFXmFGXV5BXmJGXV9GX2VMY29VYWhQYW1UZG5TZWtMYGRCVE02QyQkOhwgOhodORkbNR0cNiEfOyUfSi8hmXc9rIpEm3g2jWgsh2MriWQqkW0wkm4vhV4kXTUZPx0WLxYYKBUbLhsbMBwaHREbIBgeNzcpREcvT1IwTVM1VV9BXGtNZm9LXWhIaW1CfXNAe3JAem4+bGI/aWI/ZF1FY11Gb2VEYldGOTY4RUQ7T1BCTVVHS1dLUFxMVGFMV2NQZ2VFa18yYlUuV0ouWkkqVUgsVU06Ylk9XlY0XFc6VlE2TkcnRTkmNR8kNBkgNBYcNhkcNx8dPCUgSy8ib04pn3w7so9EsY1Dp4M8on03pYA4qIU7qIM4m3MrdEkdSCMYQR8bPSAcQSUdOyIcIRQdHRIdJBscLScgNDYiNzcgQkInTlMyQkUtSUkxfnEzlXs1gHA9c2c7b2U7dWk8YllEWFFFYFdEYVZITEA3S0g8UFZJUVtOSllSS1tQVWVUXWJHbWIyb1stZU4pXkgmY1ArXEoqQi0kRzUnRzclRzclQTMkPC4iOywjMRsjNRkfNhodOh8fQSYgWzslh2QvsIxCvJhLv5lHvJdGuZVGupZGvZpJvZlHvJVBsYo3jWAkWC8aSCUcTioeTi4gPyUeJxghJhghJhofMyojNzIkOTYlPz8pQUMqPkErS0gtemw0lX89fWw8bGM3dmw7eG1BYVpFU01GaF1FZlpHYEEyVkE0TExAUltMTVhMTE08WlU7bVovc1kpZUolXEIiZU4oY08rWEYpPi0kOSojNikjQTImRTgoNSgkLR0jMhghOBoePyAfRyYgc0sko3w1upVEy6dV0axYz6pOy6ZLyqRMzapR0K1WzqpRx6JIvpc/nG8qZDccTSccXTYeVjYePiQeLxwgLhshKxggNicjQjoqT0guZ2I7d3dHfn1HiHxAkHw/i3tAc2g5a2I4bGQ9bGRCWlVEWVREa19CXVREYj8xbEAuZ0IxXEc1UkQ0TkMwZVAudVUsclMqak4nak4mcloqbVQqUj0nPywjSDUiMyQgPCwkRjYmMyQiJxgkMRoiOhwhRSIgcEIhtYo3yKRP1LFZ2LRd3Lhe3Lda2bJV2LJW2rZc27dc17FUy6ZJwJg8lmcnYDQcWy4caD0dVTMdOB8cMhweNR0fMBofLhkgPy8kTEEmXFUsjIBDn41JloJBiXY8gXI7em06dmo6bGM9aGFDaGFHaF9FZlhCXFNJY0MycEgvc0YuaUApXTwoWkItclQud1MsdFQsc1Yre10reV0paEwlVDokSjUjUz0iPiwgPi4iUTchOSQgJxckMxshPyAhXS0cnWsqzqlP1rJc37xi48Bk5sFj5MBh4LlY37lZ4bxh37tg2rVWzqhKwZg6n28obzwbYDAbYDgcSy0cLxocMRscNh0dOh4fNBofMRsgPzEiTEAicmQwiH1BjIFGjH9Bj306jHg7gG87gHI/inlEe29HbWJGaVpCYlZFZUcza0kybUUva0ksbkoqZkMpd1YugmIvfWEue2AsgGApeFclaEchYUAhVz0jWkEkVDoiVTkhUjMgLhwhKhciOR0iVysgfUYeuo062rZa37tg48Nn6MVm5sFh475e4rxZ5L9e5cJm4b1h27ZX06xNwJY7mmklbDkZXjAaYjodRSgdKBcdLRkcQyUdVTIhSikhOR4hNCAiSzgiY1EncF8tfG83h3k7j3w4gWwzhnE6iXdBhXREdWlFb2VGbF1AaVk+ZEMybUoxakcwZkYrbUwpYT4obUoujm0xk3Uvj3EuimsrgmIlc1IiYkchYEkkZkwkXz4fUDAgKxoiJRUgMRsiUSkgeUQgmF8hzKJF4Lxc5MFj58Zq6MZo58Jj5L9h475f58Nj58Ro4bxf2bRV0KlMv5Y6kF0fbzoXYzYaYDgdPSMbMBwdRiofYTwhYz8jWTYiRykhLRggLhsgTDUiaU0ld2IzhnhBkIVKjYFHk4JDlohMl4dMmoZJlX5Hd2NAYVRBZUEybkcwZUIuYUErYEEnVTgnYUEscEosg2MtmHwxkXcwh2wrfF8lZ04iZkoicUogUTAgKRojJhcjLRkgNhwhcUEinmgnuYg227ZT48Bb5cRi6cdq6cZr6MZq58Rp5cJl6MRj58Rl4r5g27ZV0KtOv5U4kV0fdD4YXjQaWjgdXz0fbksifFYkgVoogFoqb0wlXT4kPSYjLBkiKRkkPSgkXDsiY0UoeF84iXhFh3NGj3xNmopPn4xOmoVKjnlGempHXjs0bUUxcEkubUgrakYoZEEoaUYrZEAqWjcqck8vjGwwjGwrhmEkelgkdk8iXjchKhslKhwoNCAmLhsjRiYik2IqwJA71K9Q4cBc5cNh5cRj58Vn6cZq6shv7Mty6cdr6cdp58Zq5sNl4LtY0qtKu480jVgfdUQdaEEhc0sjhV4nl28snnYvmXQxhWEvakgnUzYlNiIkKholJhknIBcoMx8lUjEnWzgsYD8uYEo4ZFM9dWRBfW9Gg3VGkn5IkXtPVTU3cUY1dUswd00sfVQscUspbkcqbkUrakEqaUMueVItgVkogFglkW0oglonNCAnIRkpLx4oMx8lLRoiVjAhqHcv1q1M4b5b5MRg5sRi5cJk5cJl6MVp68ty7M9468526ctx6Mlx6chs4b5e0apGuIowlmcnglgmfVcnjGYqlG0sh2EpcUwmXDokRysiOCEiMB0iKBgjJBYkIRcnJhsoJRkoPyQoXjQrWDMwVDMwVDo1cFo+kIBJoZBNmYlMiH1RUzU6dEY3dkoycUcrbUgsbUYrdkwse1Iuc00tdVAvelUsfVYphWApmXItXD4qIxUnJhknMB4lLxwjNB4hWTMhiFoo0alH6cZd58ll5cRg3rte371h58dq7dB27NN869R+69F56s526sxy5cNl169OtpA5lXAuf1wpgF0pdVInWTskQycfPCEeMx4gJhcgIRchHRUjHBQjGxYlHhYoIxoqKBwrKBoqSyksXDMwWzQwWTQzYjs2fFM8lXlGjXtKg3RNSjM8a0E1eUouckIpeUorglArjFktkWAtiF0vjmUxlGstlGksjWQsXD0tLBsrJhgnJRgmNCEjMx8hQCchXz0mc0soj2Utt44+1bNT3bxZ2bZZ5cRl7dBw69F16NF759B76dF76Mt05sds37xeuZVClHMye1koX0AiTDAhOiMiNCAjLB0gIxkhIRkjHhYhFhMhFhQjFBIjFhUlHBkqIh0sJh0sKB0sMyIwYjQxaTkuZDkxZDs1bEE5aUI8dE5AjltEQTA9VzQze0Msg0coklUrllwtmFoukFMtjlUxi141g1sugFQnVjQpKRkrMB8rIxgpKh0oNSMmOCQjTjUlZUcrb0wqck0qek4njF0ql20zqYQ/zKhU4L9h48Vn5Mhw6Mxy6sxx5sVm1bJVrok8hmMqdFUmWDshPScgNSQkMSMmKR4kHxkjJh8mLCEnKB8mHRYjFxMiFRIiGBUlGxkqIhwsJh0sLB8tLyMzWDM2ejwvfkIyckA0akE7c0dAZ0JAaktGQTE+Ti0yfDspi0wrjlEtk1stj1cthEwsjVUsiFkvfFMtb0UpMh8rMSIvMyQwKSAvMCQuMyQqRS4nWkIpZEgsYkMoX0Epbkspc0sndE0pflcuiF8xkmgxnXAypXs8rIVEtItGrolClHI0fV0qZ0ckWTwiPSkgLB8jJBwlIRslLSIlOywnQTAoOConMiUnJBokGRMiFxIiGhYmGxcoIBgoJRsrKx8uLSIxPSw3ZjUxdz4zbDs0ZDk5gEk/c0VAVUBJPC8/OSg1XS8riUcsiUstlFQumFwrlV0ol2Ipl2Yrl2kvcUgvNyMvNycxNCczMCU0MSUxNiUrTTUpWEEoWkApUTgmVDonX0EoZEYqdlYufFoxfFgxflkwf1YtfVMqelEseVYvdlkwb1YvWUEmSTMjNCUjHRUgGxYkIRwmKR8kPC0nTjsqQDAoOismLiEkIBYiGhMiFhIiGBUlGBQnIRgpJRwtJyAwLCMzMSc1TCwxWzAwWzI0XzU5eEM8c0dBWUFJQDJAOyk3Nhstai8rgDsrikUtlU0pmFEmlVImjlMpj1gtZz0wOCYyNScyNCczMSY0MiYxNCQrTjgqTTcmTjgmQi0mSTIlSzQmW0IrcFQucFQwb1MwdlUvcVEubUwsZ0ksZk8vaFIvWEMrQzAkLiMjHBYiFxQjHRgkLSMlOCokQzMnRTUoPC0nOCsmNSYkPSwkOiciNyUjMCElIRklKR4rJx0rJR4sLCIxLyM0Ty4yajkxZDYzaTg1Zj08Wj9CUj5HRDRBPy07MB0vUikudTYseDosgT4phT8mfz4ofj8pgD0nWSwqMyMwMSUyLiQxLiUxMCQuNSYrSzcqQy8lPikjPSolQS8lQS4nVD8qZUwtalEubFEuaksqX0IpWj8qW0MrWEQpTjolOisiKyElIhskGRQhGxUiJx4jNSgkOisjOywlNiolPzAoSTcnX0cnXEEkTDAgSy4jRCojOCYpKSEtIhwpJx4rLB8uLyMxQyszeEYwfksyckU1XD09WT5EX0RIRDI/Pi08MiQyUy4weDkseEAwf0YxfDwqfj8pgUAoczgpSystMiUxLiUzJx8vJx0sKx4pNCUrQjArPi0oNyQkOyknQC0nQC4oTjsqVUArW0UrXUQqVz0oTTYnVT4pV0MrTDspPi8mLCIjIxsjHBciGBQhIhkhKh8hMCIhLSEhKx8hNCYiQjAjVj4mYkcmVzoiTzIhTC0hPyckKh4nGxgoIB0rKh8sKR8uLSIyLiQ0VTI0c0A1ZTw6VDc/Vz5HY0RKSTQ7STQ6Pyo0bUc2iVc2i184jWQ7iV03j1wzilcxZ0A0QS41NSgzLyYzKiAvKB0sKx8rMyUtOCksNycpMyMnOykoOikoOCgoRTIpRDEoSjYpTjcpSjMoSzYoUz4qUT8rSTksNCcnKR4lIxskHBciIBkiJRsiKB4iKB0gIBUeJhkePisgSzIjYEAmYkQmXD8kVzYjQScjJBglGRQmGhYpHRoqLCEtMSQxLyU0LiY2OCg4VDI5Wjc9TjZATzxGUT1HUTo8TzY6Vj05h2c9jm0+knE9k3I+k3I9l3U9k245ZUo2OyoyNSUwMCUzMCQzKyAuKyEvMiYwNCYsNCYpNCUoOSgoMiInMyQoPSsoQjApQi8nQC0nRTEnUDspTjooSTgsOiwqLCAkKBwjIBgkIBgkIRgjIhkkJR0kIhojIBghMyQiRS8jUDMkY0ImXT4lVTYkNSAjGhQiGBMkHBUoHRgrHRkrKSEuOyoxNScyMyg3Qy84aUU3bUs6WD89TT1HUEBJVT9BVzw5fVs6j2w8kW08lXA7mHE7nHQ6nHI4jmU2Qi4xMyUwMiUxMCY1MiY1MCQxMCUyMiczMyUuMiQpMyQoOignMCAnMiQoOyspPy0oOigmOScnRzUpUDsoSTYmPS4nNyooMSQlIhkkHRUkIhgkHhcjHhgkIBokHxslKyMoPy4mSzIlTzMlXT4lUDMjLhshGhAhGhIiGxMkHRUoHhgqHhotJSEwQCwxOys0Myk3PC06Z0Y3eFI3elU6ZUtAZUhCbFFHb046e1Y4elc3f146gV86g2A6i2Y4h2A2Wz80MyYwNikyNis1OSw2OCgzNCYyLiQyLSQyNCYuLyIqLiEoOCcpLyAoMSQoOSopOyooNyYoPSsoSTYpSTYpQC4nOysmOywoKyAmHhcmHhYkHhYjHBYjHxglHRolHhslLyUnQi8lRy0iQysjQywkLx4jGhAgIRIgIBMiHBEjHxUoHxorHhsuJCEyOis0PSw1Niw5NCk5VDo5cEk5cEw5cE08akg9WElMTDg7SzY2Tjk1VkI3Xkg4X0g2XkY1TTg1NSgyMiUxMCUyOSozQzAyQi0xOCcwLiIwKyIxLyQvLCArLB8pNCUpLR8oLSEpNScpNicpNygpQTApRTIoRDEpPi0nPC0nNikoIxsnHxcmHhYkHBUiHBYiHRglGhclHhomLSMlOCYjNiMhMB4jJRgkHRQiGw8fJhQgIRMiIhIjIRYnHhosHhwvIyAxLSUzLiYzLCU1LSY3NCw7QTM9PzE7SDg/SzpBU0dNSzg8TTk3Ujw1V0E2XUc1WUEzSDMxNicwNCUwMCMwMSQyPSswRjEuRzEvPSovNSUuMCQvLiEtKh4rJxwpKh4nKR0oKx8pMCIoMSMmOCkoPy0pQi4pQS4nPy0nNignKR4oIhonIRkmHhYjHBUiGxYjFxQjFhUjHBkkKyIkNCQhKxsgHxQhGRIiGRAgHg8fJhQgIhMiIREgIRQlHhkqHhstIx8wKiIwJyMxKSQ0LCU0MCo6Oi48Py85SDY+TzxCXEtKUjw6VT44Vj82WEM1WEI1RjMzOyoyOScwNykyNSk2OSs0Qi4uSzQvTjYwRjAvOSctMyIrMR4oJBclIhcnJBgnKB0pLSEqLiApLyAnOCgoPisoQS4oQS0mOyonKh4mJBonIhonIhkmIRgkHBUiFxQjFhMiFxQiGxcjKiEiKx4gFxAgFRAiGREiHREiJRIgJREfIREhHxAhIRIiHRYoHBktJB4wLSMvLCQxLSY1LCY1MSk5Pi47STI4VDs9WkA+WkhHTzg2UDk2Uz01UT01Oy00MyUyOCk0PS41OCszOywzRDE0SzMxUTkwUTkvRi4rOiUoMx8mLxslIxYkIhcnIxcnJxsoLSIqKx4nLiEoNicpQzAqRjIpPConLiAmJBklIRgmIhomIxomIBglGxYkFxQjFxQiFxQiGhciJBwhGBIgDQsgEg0hGQ8iIxMjJhMgIA8eGw8hGw8hHRAhHRMkGxgsJiAwLSQxKiQyKiQ0LSc3MSk5PDA8SzU7Vjw9Vzw7V0RDUzs2Tjc0TjgzPy40NCcyMycyOiwyPy0xRCwtRy0rSC8wRi4vSC4sSS4qQyspPiYmOSIjLx0lJRkmJRgmKRomJBgnJhsnKBsmLiAoOSkpRzUrPSwoLyAnKhwnJBgmIBYlIxomIxsmHhclHBclGRUkFhQkGBUjGxkjGxUhEA0gDQsgEgsfHg8gKhUhKRQgIxAdGw8hGhEhGhAgIBIhGxcqJiAvMCYzKiQyJyIyLSY2Mio6PzE9UDg9Ujw/Vj9AXEdCWD42TzYyPy0yOSozOCozOSszOScvOiItQCUsPSUsNCEtNyIsOSUrNiEpNCEpNCEoNyElLhslIBQmJRYnKhsoJBkoIhYmJhknMiQpPy4pPSspMiMnLR0oKRsnIhYlIRYlIhkmIhklHBYkHBcmGRUmFRMkGBUkHBglFRIhDg0hEQ0gFg0gIREgKRUhLBQgLBIeLxYfJxUgGxAgHBEiHhUnIBwvJiEwJyAwJyIxLCY1MSg4PC87VTw9Vz4/YEZEYUk/VTkzRi4xNyYxOiozPi0zOykxMh8tMx4tNSAwMh0rMxwnPiQnPikpMx8pJhkqLx4pNiEoKhgnIRMmIxUoJBcpIhUnIhUmKh0oNycpNicpMiMpMSEnLh4pKBooIhYmIRYmHxYlHBQkGhQlGhUlFxMlExEkFRIkGBQkEhEiDw4jEw8hFw0hHg8gJBEfJREgLBMeNBggKRUhHg8gGA4iHRMlIhssIR0vIhwvJiAwKyU2MCg4Nyo4Vjw9XkJAXUVEZUo/TTMyOCYxLyExOCk1PCozNCIvOSArQiUsWjQrZTgmWS4kVC0kWTMlVi8lPiElKRopMB4pKhkmIhQnIhYpIxcoIRQlIxYlKBsmLB8mLiAoLyAoLR4nKhonJBcnIRUlIBUlGxMkGBMjGxUlGhQkExEjEhAjFBIjEhAiEA8iDw0jEA0hFg0gIg8fJhEfIw8fJQ8eJxEfIRAiGQ4hFA0iGhMkIRgpIBosIh0uJB8vJyM0JyM1LiU3STQ7WT09WkRFYkc+STI0MyQzLyIzNCU0NCQzMB8uRicrWTArbD4pbDsnVCokXTYlZzwmaTwmTSglMBknJhcpIhYnHRInHRIoIBQoJBUnLBwnKBsmJRknKR0oJxknJBcmJRYnIhYmHxQlHhUmGhMlGRQkHBYlFxMlEA8jEhEkExElEA4jEA8iDg0jEQ4iGw8hHw8gJBEhIxAiHg0fHgwfHA4iGxAiFxAjFhEmGxcqHRksIh0uIh4vJB8xJiI1KSU4Nys5RjU+VkJFWkA8RS81LiIzLSM1MyU1LyAyLBwuSissVzArYjYqZzwod00naj4lbkMobEIoYTckXzUlOR8pLx0pPiwsSTQuQisrMB4oJhgnJBgnJhkoJRknIxYnIBQnHxMnHxQnHRUnHBQnHBUmGxQmGBQkEQ8jDQ0iEA8kEQ8kEQ8lERAkEQ8iGBAjHhAkGg4iHQ8iJxMiKRIhIQ0gHg8hIBEiGxEjFRAmGBUqHRgsJB0uJRwtJR4wJiI1JyM3LSU2OC89RzxGW0A8QCo2LSI2LyQ4MyY3JxwyLR0uSistYzwreU0of1UrYzkoYzclb0UpcUkqdUsoa0Ird1Aupn88yqFKzaBIvo1AoHM3dFExRzAsJhgpGxAoHBEoIBMoHBEnGhEnGxMpHBQoHBcoGRQnFBAlDw0jDAwkDw4lEhAlEhAlEhElEhAkFA4kGA4kHQ8kIhAjLBQiKhIhIA4hGw0jFg0jFA0jFA8lGBUrHRgtIhsvJRwvJh4xJR80JyM4KyQ3MSs9QDlGWD88NSU3LiM4LyM4LiQ3Jx40Lx4vQicsZj8qc0gpXzYsZzwpbEMoUyooYjcpWzQqbEgusIg91KpP2K5T1KpRzKBKxZdDwpFAs4E7j2Q2aEkyQCktHQ8oGhApHRMpHBQqGxQpGRUpFxQoFREnDg0lCwskDw4mEQ8lDw4jERAkEhAlEQ4lGRAkIRImJRIkKRQlKBIjHw0jGQ0kFQ0mEw4mFxIpGhguIBovJhwwJxwvJRwxJh00KyI3LyU5Mi0/QThHUjo8NCU3LSM4LSI4LiM4Jh02Kh0yPycvWzcsVjItXjQsaD0qSyorTikrUigrUy8selYxt45Fx51NzaNPy6BMyZ5MyZtIwpdHvY9DvYxBwpFDtYI8ckoxJhYqFA0rGBMsHBUrGxUrGhUqFRIoEA4nDQwmDgwmDg0mEA4mEQ8mEhAnEQ4lEw4mGRAoHxAnIxEnJRInHQ4mGQ4nGRAqHhgvHBcvGhYvJB41Jx81KB0yKB00KR00LSQ4MiY6NSo9QzdEVjs4MyM2KiI3LCE0LyE0JBsyIBgvNSMvQyctQCQtYzgrUCspSCcoWC8oUi8rWDUtdk8wrYA+uo9FvpNGvZFEwpRFx5lHxZlHw5VEvY9BuotAuYg8tH44lGMzXUAtKR4rExApEhEpFRIoEQ8lDw0lDw0lDgwkDgwkEA4lDQ0kCgojDAsjCwojEAwlFw0kIBAlJhIlHQ4kGQ0kGhAmHhcsGxUqHxkuJBwxJRwyJB0zJx81Kh4zLSU5MSY4Myk7QjVCVDo4MB80KSE1LiAyLiAyIxowGRMtJxgtNh4qOB4rQyQpQiMoRyYmTSsnSy8rVDMsZT0skWM1pnY6pXg7q308tYU+vY5BwJJEw5VDwpNBv5A+v408vYo7w447v4c2nGswWTgpKRkmEA4lDQwjBQciBAYjBwgjCQoiDw0jGBIiHBQfFA0hFQogGAwfEgogEgsjHQ8kHA4kGw0jFg8mFxEoIh0wIx4xIxksJBotIxwyJCAzJR4yLiU4LiQ2LSU3PDA+TzY7LCA1JB0zJRkvJhwxIRkwGBMuGxQsLRoqMh4qNRwoNhsnNyEpOyQrPCMrPyYqUjEqZT8wgVMyhlcylmc1p3Y5sn85uYg9vY1BvY5DvI0/wpA9vos7u4Y5x5E8yZY/pWwyZjQmMB4kGxQjNCMiSC8hOyUhKxYgPRweZTgdcUEbXS4cTyMdTSIdRiAdJhIgFQ0iFw0lHxAnHxEnHxcsPjlJNTBCIRksIRctHhgvIh4yIx80LCU4LSQ2MCQ0Oy49Wzg2NiMzHhgwHxIqHhIqHBIrFA8rEg8rGxMrJhgqKBYnJxQmKxsqNiIrNB8rLRoqPCYqRSssRyorZEAujV80onE3q3g0sn42uIU7toU7s4A6vIc7uIU5l2UynGUxxI08wos6mGMpfkshcUMghFMfm2Udh1EbdkAabzgXbDcYcTwYcjsYZTEZWCoaUiYbSyIcJxEfEgshEw0kGQ8mGhInNSs8MSo8IhotIhguHhowIR0yJR80KSI2Kh8yNiUyQS06Yjk2MyIzHBYuHhMrHxMrGQ8pFA8rEw8rEw4qGBEqGhAmGw8lHhInJhgpKhkqJBUoKBkqVDktdVMylm44lGc2l2UzoW4yp3QzrHk2rno1r3o1sHo2uYQ4rXs3az8obT0mnmQvpmYsi0snekYidkQccD8bdD4acTwZcjoXZjAXZzAYeUAXdT4XUyMZTCIbTCQdOxoeHg4gEQwiEQ0kEg4lHBInHBQpHhYrHxgtHRowIRwxIxswJR4xJh0wOCMxPy05NyU2JhwzIRcuIxguIBcuGBAqFhArGhQtGxMsGRIrFw8nGg4lGA0lGg8mGAwmNyQpgFsvlmgwpHY2t4pApnk6jVwxkF0ummgxoG0zpnIzrnk0nmkwmmUwvIY5sXw1bUImWi0ge0AmjUoniUcle0UfZjYbXi8ZbjkYaTMXajQWWyoYVicYYi0YWicXTyIZTiEaRh4cLBIdFAoeDgoiDwwjEw0iGxMoHBYqGRQpHBkuHhovHhcrIxsvKhwuQiYvRC02KyI4JRsyHxYtIBcuGhQsFxApGBEpGxQrHhUqIBQnGxAnFw4nFg8mFA0mHRInflMujl4vhFYvpXg5tYhBs4Y9n240gk8shlMrk18tl2QvqnUztYA1j10tiVYtr3gxq3Mvc0IiWCweZTMjgD8keDwhZDUaVSobWi4aYDAYcToWZzQXSSEZQxsYTCEXRBwYQRgZRxoZNRIZFAkbDQgdDQgfDgoeFRAlGBMpFREnGxkuHhowHRYqJxsuMB4uSygsUC4yKyE2IxgvGRIqGxQrHBUsHRMqHxMoHhQoHRInHxMmHRInFxAnFhAmEAslMR0ofkwqdUQpmGw2pXg4roA7t4k+q3o2jl0vdkcphVIriVgshlUrpnExuoU2ilkrdUQmlFwqnF4pbDofSyQbUSYfUSMeTiUbSiUbSyUbQB8aUicZXi4YRCAYPx4ZPhsXNhcYLxMaNRMbJw0aEgkcDAgcDQkdDwseEg4kFxQpFREmGBQoHhYqIRYpKx8xMSAvTigrVTAxJh82HxcuFg8pGRIrIBYsIRQqHhIoIBInIxMmIhQlIRMmIBInHxEmGgsmQyQofEcnilgslWcxjl4wrX02s4M6qHc3lGAueEgobD8ohFEqfEwoc0ImnmgurnUvc0QnZTklik8nllYmYzUfQyAbTCQbPx4cOxwcQh8bMRcbNxkaQSAaORsaNBgbORsaNRgaKhAaJw8aIAwbDwccCgYbDAgbDAkdEQ0kFREmGBImGxImHxQpJhstLyM0Lh4uTCgrUywwIRoyGBErEw0pFw4oHBEoHhEoIBInIxQnIxQmIhMlIBImIBEmIxIlIBEmSCcmeUQnglQre0sskF0vqXg0rXw3lmEvf0onbD4mXDAlVi0kbD8laDgkZTQje0Ule0QlZTUjWi8je0IljUolUiQdPRsZMRcbNhcaNxcZKBEaLRQaLhYbKBMbKhMbKxQbLRMZIg4ZGgoZFwkaDQYaCgYZCwccDAkdEQwgFw8iHhIkHxcoHRUpJRcpLiAwLx0tQyMrTCswHxcvFA0oEQwoFAwnFwwlGg4mGA8mGxEmGg8mGA8lGg8lHxAlJBYnJhkpOSEoYjEmckQsekwtl2QvpXQykV0rcD8nXDElVC4kTiciPx4iRSQiVSwiVSkiTCMhUCchXS8iUychPhsgVygiRRwfIA4cIQ8cKxEaJg8aHg0aIA4bHg4cHQ4dHQ0cHQ0bHQwaFwoZEQgYDgYZDQcZDggaDwgcEAkdEwseHA8gHxAjHBIlIBQlJxUkLBwsLhwtOh4rPyMvIRYtFQwmFQ0oGw8oIBInHREnFg4mFA0lFAwkFAwkFw0jGw8lHxElJxcnLRsqQSEnYjAme0cnmWQrjVsqYjUjTiciSygjTysjTikiTyoiTysjSychUCwiUi4jQyUhPSAfPx4eMxkfJxIfIQ8eFgweFgscFwobEQkcEQkbEAkcEQocFAocFAobEgkbEQgZEAkZDwgYDAYaDAYZDQYZDgcaFAkbGQweGg8gGg8hHREjJxQjKBYlKBkqKxoqNBsqNx4tJRgtHhIpHhEpIBEoIBMnIBUoHxQoGxAlGw8lHRAmHA8mHRAlHg8jJhQkKhcnKhcmORoiZTMigk4mYTYkOx8iPx8iRCQjPiEiNx0hOR8iPCAhPCAhQiklQSolNx4hLxkfKxYeKxYeKxQeJxIeIQ8dGQsdFQkcEwgbEAcbDQccDAccDwcbEAgbDggcDQcbDgkbDwgaCwYaCwUYCQUYCQcaDwkcFQ0gGw8gGxAhHhIjJRMjJBUnJhcoJhcoMBoqNx4tJRgvIBQrHhIqHxMpHxMpJBUoHhEnGw4kHhAkHBElHhImIREkHxAjJBMjIhEkIhEkJxIjSCMjbTwlTiUiNRYhNxciORwiMBoiLxkiLxkiOCAjOyIkOyMlNx8kLhcgKxUfJxEeJhEeJhEfJQ8fIA4eGwwdGAkbFgkbEggaDQcaCwccCgYcCgYbCgccDAgcDAgbCwgaCQYZCQYZCAUZCQYaDAodEQ4iHxEhIRIhHxMjIRMiHxIlJRUnJBcpLhkqNh8uHxUuGA8pGQ4pGg8oGhAnGg8lEwwkFg0jHBAjGxAlHRAkHxAjHw8iHQ8jHA4jIg8hKxMhOxshUychPhofMRMfMhIhMxMfNBcfNhwhNx4iOyEjPSEjOB0hMRcgKxQeKBEdJQ8dJBAdIxAeIQ8eGQwcFQsbEgkbEAkbDggZCQYYCAYZCAYZCQYZCQYbCwYaCwgaCgcYCAYYCAYXCAYYCQYZCwgcDwsfHA8fJREeHBAeGxAgHBAiIhMlIBUnLRorMBssHxMsGA0mFwwnGg8nFg4mEQwkEgwkFg0kFg8kGBAlHBEkHA8kGA0iFw0iHg8jJREiKBIiMBQhMRUhKBMgJxEfJA4fJw4fKxEeLRUfKxYgKhUgLRUgJxIfHw4fGQwdFgsbEgkcEAocEAocEAocDgkbDQkbEAkbEAgaDQgZCAYYBwUYCAYaCQYaCQYbCAYaCAUZCAUYCAUYCQYZCAYZCAYaCQYZCggbGQ0dLBIdHQ8cGg0dGg0hIBEkHhEnKRgqKRgqHhMrGA0kGA0lGA4lFAwjEAohEQohFwsiGQ4iFw4jGA4iFgwhFgofGwwfIQ8hKBIhJxIiLBEfKRAeIQ4eIQwdGgkdGAoeHAscIw4dIQ4dIQ0cHgwdFwocFAsdDgkbCwgaCgcaCQYZCgcaCggbCAYZCgcYDAcZDQcYCQYYBgQWBgQXBgUYCAYYCAYYBwQXCAUXBwUWCAUWCAUXBwUXBgYXCAcXCAYXEQkZKBAaHQ8aFwsaGAwcGw4hGRAkJBMlIxMlHBMtGQ4mFw0lFg4lFQwkEwkhFwohHA0iGQwiFAshEgshFQohGAofHQwfIQ0fIw4fIQ8gHQsfIgweHQwdIAwdHQkdGwkfHgseJQ4dIg0cIAwbGAocFgkcFQodDwkcCwcaCgYaCAYZCAYZCQcaCAYZCAYZCwYZDQcYCQYYBQQXBgQYBgYYBwUZBwUYBwUXBwQWBwUWBwUWBwQWBwUWBgUWCQYXCwYXEQkYGw0ZFQwaEgoaFAoaFgwdFAwfIhAiJRIkHBEqGA0mEgkjEwkjFAsiEwsjFgoiGQ0jFQwjEgsiEQohGAsgHw0gIg4fIgwfHAoeGgsfFgkfFQkfEwgdGgodHQodHwoeHAodJg0dIwodGQgbEQcbEQccFgkdEggcCwYbCgYaBwQZBgQYBgUZBwUaBwUZCwYZDQcZCQYYBgUXBQQXBQQXBgQYBwUXBwQXBwQXCQUXCQUXBwUWBgUWBQQVBwQVCQUWEQgYFQoZEwkZFQsaEwoaFgobFQocIg8hIxAkGQwmFgskEwkjEQchEgggEwoiEgoiEgkhEwohEwohFwogIQ4hIxAgIg8gIw8gIAwfHQwfGgsgFQkgDwcdFQgdHAodHwodIgocJwsdJQkdFgccEgccFAgcFQgcEggcDwgcDQcbCAQZCQYZCgcaBwYbBwUaDQcZEwgZCgYYBQQXBQQXBQMXBQQXBQQXBgMXCAUXDAYXCQUXBwQWBgQWBQMWBgQWCAUYEQcXFQgYFggXGwoZEggaFAgaFQgcHQ0hHw4lFgwoEwkjFgokFQojEwgiEQkiEQkiEQcgEgggFAkgGwwiIhAjIRAiIQ8iHQ0iGQohFgsgFQkgFgogFAkfGAkeHwsgIAsfIQseKgwdJwoeFwgdEwgeFAcdEgccDggdDAgdDQccCgYbDQYbEQkcDAkcDAcaFwkaGAkaDgYZBwUYCAYZBwYaBwUZBgQZBgQYCQUXEgYXDQYXBwQXBwQXBwQXBwQXCQUZDAYXEgcXFAgYFggZEAcaEAcbFQgeFgohGQ8mIRo1DgknEwsnFQslEgkkEgomFQsmFgwmFQwkFg0mGA0nGA0lGw4lGQ0mGQ4oGhAoFw8mFQ0lFQwjFgwjGAoiGwsiHQ0jHw4jKRAkKBAlJBAlHA0jGQwiGQwjFQwiEQshEAohDwohDgkgEQsgEQsgEgsfGAoeEwoeDwkeDwwiDgwiCggeBwUcCAYdCAYbCgccDQccCgYaBwUbBwUbBwUbCAYaBwUZBgUYCQUYDAYZDAcbDQceDwgfEwsiEAkiHRkv';
  let _grid=null;
  function monaGrid(){ if(_grid)return _grid;
    const bin=typeof atob!=='undefined'?atob(MONA_GRID_B64):Buffer.from(MONA_GRID_B64,'base64').toString('binary');
    _grid=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++)_grid[i]=bin.charCodeAt(i); return _grid; }
  function monaTarget(x,y){
    const g=monaGrid(),GW=64,GH=95;
    const fx=clamp(x/352,0,1)*(GW-1),fy=clamp(y/524,0,1)*(GH-1);
    const x0=Math.floor(fx),y0=Math.floor(fy),x1=Math.min(GW-1,x0+1),y1=Math.min(GH-1,y0+1);
    const tx=fx-x0,ty=fy-y0,out=[0,0,0];
    for(let c=0;c<3;c++){
      const a=g[(y0*GW+x0)*3+c],b=g[(y0*GW+x1)*3+c],d=g[(y1*GW+x0)*3+c],e=g[(y1*GW+x1)*3+c];
      out[c]=((a*(1-tx)+b*tx)*(1-ty)+(d*(1-tx)+e*tx)*ty)/255;
    }
    const lum=0.3*out[0]+0.59*out[1]+0.11*out[2];
    return out.map(v=>(lum+(v-lum)*0.84)*0.96);
  }

  function contemporaryTarget(x,y){
    let c=mix([0.44,0.34,0.24],[0.29,0.21,0.15],smooth(0,440,y));
    c=mix(c,[0.52,0.42,0.29],0.3*Math.max(0,Math.sin(x*0.018+y*0.011)));
    const ecru=gauss(x,y,138,158,92,118);
    c=mix(c,[0.91,0.86,0.73],smooth(0.22,0.66,ecru)*0.94);
    const blue=gauss(x,y,262,118,58,70);
    c=mix(c,[0.18,0.22,0.46],smooth(0.25,0.7,blue)*0.88);
    c=mix(c,[0.50,0.20,0.15],smooth(318,352,y+26*Math.sin(x*0.02))*0.92*(1-smooth(250,330,x)));
    c=mix(c,[0.36,0.38,0.21],0.75*gauss(x,y,286,318,72,58));
    const dot=Math.sin(x*0.55)*Math.sin(y*0.5+1.3);
    c=mix(c,[0.24,0.30,0.62],smooth(0.94,0.995,dot)*0.85*(1-smooth(0.3,0.7,ecru)));
    c=mix(c,[0.13,0.10,0.08],0.88*Math.exp(-(((x-(196-0.18*(y-220)))/13)**2))*smooth(60,140,y)*(1-smooth(350,425,y)));
    c=mix(c,[0.87,0.81,0.67],0.5*gauss(x,y,170,398,145,17));
    c=mix(c,[0.20,0.15,0.11],0.55*gauss(x,y,86,262,44,30));
    return c;
  }

  const TARGETS={mona:monaTarget,contemporary:contemporaryTarget};

  // material choice by intention: resistant plane = opaque, deepening = transparent glaze
  function materialFor(target,current,stage){
    const lt=0.3*target[0]+0.59*target[1]+0.11*target[2];
    const lc=current?0.3*current[0]+0.59*current[1]+0.11*current[2]:0.5;
    if(stage==='finish'&&lt<lc-0.04) return {cls:'透明色グレーズ',hiding:0.16,opacity:0.42,thin:0.72};
    if(stage==='finish'&&lt>lc+0.10) return {cls:'不透明色スカンブル',hiding:0.92,opacity:0.55,thin:0.25,scumble:true};
    if(lt<0.22) return {cls:'透明色の深い暗部',hiding:0.22,opacity:0.8,thin:0.45};
    return {cls:'不透明色の色面',hiding:0.9,opacity:1,thin:0.12};
  }

  function build(motifId,OilPaint,opts){
    opts=opts||{};
    const M=MOTIFS[motifId], target=TARGETS[motifId];
    const rng=mulberry32(opts.seed||20261222);
    const p=new OilPaint.OilPainting(M.w,M.h,{seed:11,ground:motifId==='mona'?'#c9b18c':'#8a7355',light:[-0.7,-0.25,0.55],impasto:0.35,step:2.1});
    const events=[], evaluations=[];
    const jit=(v,a)=>v+(rng()-0.5)*2*a;
    function emit(stage,spec,intention){
      const e={stage,spec,intention:intention||''};
      events.push(e);
      if(spec.dry)p.dry(); else if(spec.wipe)p.wipe();
      else if(spec.tool)p.applyTool(spec); else p.stroke(spec);
      return e;
    }
    function strokeAt(stage,cx,cy,ang,len,size,brush,speed,mat,load,extra,intention){
      const dx=Math.cos(ang)*len/2,dy=Math.sin(ang)*len/2;
      const bend=(rng()-0.5)*len*0.16;
      const pts=[[cx-dx,cy-dy],[cx-Math.sin(ang)*bend+jit(0,2),cy+Math.cos(ang)*bend+jit(0,2)],[cx+dx,cy+dy]];
      const col=target(clamp(cx,0,M.w-1),clamp(cy,0,M.h-1));
      const spec=Object.assign({points:pts,color:hex(col),brush,size:size*(0.88+rng()*0.3),
        load:load*(0.85+rng()*0.35),speed:speed*(0.8+rng()*0.45),dirty:0.12,stir:0.88,
        opacity:mat.opacity,thin:mat.thin,material:{hiding:mat.hiding,cls:mat.cls}},extra||{});
      if(mat.scumble)spec.scumble=true;
      return emit(stage,spec,intention);
    }
    // ---- 1 ground: thin warm imprimatura, hake, slow ----
    for(let y=14;y<M.h;y+=30){
      emit('ground',{points:[[2,jit(y,4)],[M.w/2,jit(y,7)],[M.w-2,jit(y,4)]],
        color:motifId==='mona'?'#b99a6e':'#7d6242',brush:'fan',size:64,load:0.5,thin:0.7,
        speed:55,dirty:0,material:{hiding:0.35,cls:'薄い地塗り'}},'地を作る。薄く、抵抗を残す');
    }
    if(motifId==='mona'){
      // underdrawing: placement lines only, to be covered by planes
      const line={color:'#4a3421',brush:'round',size:3.2,load:0.65,thin:0.55,speed:120,dirty:0,material:{hiding:0.3,cls:'下描き線'}};
      const P=k=>[MONA_LM[k][0]*352,MONA_LM[k][1]*524];
      const seg=(a,b,label)=>emit('ground',Object.assign({points:[P(a),[(P(a)[0]+P(b)[0])/2,(P(a)[1]+P(b)[1])/2],P(b)]},line),label);
      // measured structure: head turned to viewer, torso diagonal, hands crossed low-left
      seg('headTop','chin','頭部の軸（実測）'); seg('eyeL','eyeR','目の高さ（実測）');
      seg('hairL','jawL','髪と顎の左'); seg('hairR','jawR','髪と顎の右');
      seg('neckL','hands','胴体の斜めの軸'); seg('shoulderL','shoulderR','肩の傾き（実測）');
      seg('shoulderL','elbowL','左腕の流れ'); seg('elbowL','wrist','前腕から手首');
      seg('wrist','fingertips','上の手'); seg('hands','lowerFingers','下の手');
      seg('drapeA','drapeB','肩のドレープの斜線'); seg('chest','hands','胸から手への重なり');
    }
    // ---- 2 big planes: form-following strokes, opaque where resistant ----
    const planeStep=motifId==='mona'?21:32;
    for(let y=planeStep/2;y<M.h;y+=planeStep){
      for(let x=planeStep/2;x<M.w;x+=planeStep*1.25){
        const cx=jit(x,7),cy=jit(y,6);
        const col=target(cx,cy);
        const mat=materialFor(col,null,'shapes');
        // direction follows local form: gradient tangent
        const gx=target(cx+6,cy)[0]-target(cx-6,cy)[0], gy=target(cx,cy+6)[0]-target(cx,cy-6)[0];
        const ang=Math.atan2(gy,gx)+Math.PI/2+(rng()-0.5)*0.35;
        strokeAt('shapes',cx,cy,ang,planeStep*2.4,planeStep*0.88,rng()<0.7?'flat':'filbert',85,mat,0.95,null,
          mat.cls+'で大きな色面');
      }
    }
    // ---- evaluation loop: render, measure, correct ----
    const out=new Uint8ClampedArray(M.w*M.h*4);
    function evaluate(stage,round){
      p.renderTo(out);
      let err=0,n=0,worst=[];
      const cell=stage==='value'?22:stage==='wet'?15:10;
      for(let cy=cell/2;cy<M.h;cy+=cell)for(let cx=cell/2;cx<M.w;cx+=cell){
        let r=0,g=0,b=0,cnt=0;
        for(let y=Math.max(0,cy-cell/3|0);y<Math.min(M.h,cy+cell/3);y+=3)
          for(let x=Math.max(0,cx-cell/3|0);x<Math.min(M.w,cx+cell/3);x+=3){
            const i=(y*M.w+x)*4;r+=out[i]/255;g+=out[i+1]/255;b+=out[i+2]/255;cnt++;}
        const cur=[r/cnt,g/cnt,b/cnt],tar=target(cx,cy);
        let e=Math.hypot(cur[0]-tar[0],cur[1]-tar[1],cur[2]-tar[2]); if(motifId==='mona'&&cx>105&&cx<250&&cy>85&&cy<300)e*=2.6; if(motifId==='mona'&&cy>380&&cy<500)e*=1.8;
        err+=e;n++;worst.push({cx,cy,e,cur,tar});
      }
      worst.sort((a,b)=>b.e-a.e);
      const mean=err/n;
      evaluations.push({stage,round,meanError:+mean.toFixed(4),worst:worst.slice(0,5).map(w=>({x:Math.round(w.cx),y:Math.round(w.cy),e:+w.e.toFixed(3)}))});
      return {mean,worst,cell};
    }
    function correctionRounds(stage,rounds,batch,size,speed,brush){
      for(let r=0;r<rounds;r++){
        const ev=evaluate(stage,r);
        let placed=0;
        for(const w of ev.worst){
          if(placed>=batch)break;
          if(w.e<0.045)continue;
          // keep corrections separated so one problem is not buried
          const cx=jit(w.cx,4),cy=jit(w.cy,4);
          const gx=target(cx+5,cy)[0]-target(cx-5,cy)[0],gy=target(cx,cy+5)[0]-target(cx,cy-5)[0];
          const ang=Math.atan2(gy,gx)+Math.PI/2+(rng()-0.5)*0.3;
          const mat=materialFor(w.tar,w.cur,stage);
          strokeAt(stage,cx,cy,ang,size*2.4,size,brush,speed,mat,0.8,null,
            '検査で見つけた問題を'+mat.cls+'で直す');
          placed++;
        }
        if(placed===0)break;
      }
    }
    // ---- 3 value: modelling, medium brush, slower ----
    correctionRounds('value',motifId==='mona'?13:8,26,9,70,'filbert');
    // ---- 4 wet: look and change, sfumato softening for Mona ----
    if(motifId==='mona'){
      const soft=(pts,size,op)=>emit('wet',{points:pts,brush:'soft',size,load:0,opacity:op,speed:45},'スフマート。境界を薄層で溶かす');
      soft([[128,140],[120,190],[136,238]],30,0.55);
      soft([[202,140],[210,192],[196,238]],30,0.55);
      soft([[132,228],[160,240],[192,230]],22,0.45);
      soft([[132,168],[160,160],[190,168]],20,0.4);
      soft([[140,112],[166,100],[192,112]],24,0.4);
    }else{
      // chance: mash a passage, then answer it with line (kept, not erased)
      emit('wet',{tool:'mash',at:[238,150],radius:52,strength:0.5,twist:0.9,seedOffset:5},'ぐしゃぐしゃにして偶然を拾う');
      emit('wet',{points:[[120,90],[196,210],[150,360]],color:'#241a12',brush:'round',size:5,load:0.9,speed:420,dirty:0.1,material:{hiding:0.5,cls:'線で答える'}},'偶然に線で答える。さっと引く');
      emit('wet',{points:[[60,300],[180,262],[310,330]],color:'#e9dfc4',brush:'flat',size:16,load:0.85,speed:260,dirty:0.15,material:{hiding:0.92,cls:'不透明色の色面'}},'面で切り返す');
    }
    correctionRounds('wet',motifId==='mona'?11:7,24,6.5,95,'filbert');
    // dry, then glazes / scumble / detail
    emit('finish',{dry:1},'乾かす。透明色はここから');
    correctionRounds('finish',motifId==='mona'?26:10,28,3.6,55,'round');
    if(motifId==='mona'){
      const P=k=>[MONA_LM[k][0]*352,MONA_LM[k][1]*524];
      const acc=(pts,color,size,op,label)=>emit('finish',{points:pts,color,brush:'round',size,load:0.55,thin:0.5,opacity:op,speed:60,dirty:0.05,material:{hiding:0.55,cls:'透明色の細部'}},label);
      for(const k of ['eyeL','eyeR']){const e=P(k);
        acc([[e[0]-9,e[1]-2],[e[0],e[1]-4],[e[0]+9,e[1]-2]],'#3a2818',2.6,0.75,'瞼の線（実測位置）');
        acc([[e[0]-3,e[1]],[e[0]+3,e[1]]],'#1c120a',3.4,0.85,'虹彩（実測位置）');}
      const n=P('nose'); acc([[n[0]-6,n[1]+3],[n[0],n[1]+6],[n[0]+7,n[1]+3]],'#6b4a30',2.4,0.6,'鼻の下の影');
      const m=P('mouth'); acc([[m[0]-13,m[1]],[m[0],m[1]+3],[m[0]+13,m[1]-1]],'#7a4a34',2.6,0.7,'口の線（実測位置）');
      const f=P('fingertips'); acc([[f[0]-38,f[1]-16],[f[0]-8,f[1]-4],[f[0]+2,f[1]+2]],'#8a6844',2.6,0.55,'指の分かれ目');
    }
    const finalEv=evaluate('finish',99);
    return {motif:motifId,w:M.w,h:M.h,events,evaluations,finalMeanError:finalEv.mean,painting:p};
  }

  const api={MOTIFS,STAGES,build,target:TARGETS};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  global.PaintAtelier=api;
})(typeof window!=='undefined'?window:globalThis);

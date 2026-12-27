import os,json,urllib.request
KEY=os.environ["API_KEY"];L=os.environ.get("LEAGUE","542");S=os.environ.get("SEASON","2026")
def get(p):
    r=urllib.request.Request("https://v3.football.api-sports.io/"+p,headers={"x-apisports-key":KEY})
    j=json.load(urllib.request.urlopen(r,timeout=30))
    if j.get("errors"): raise SystemExit(f"API error: {j['errors']}")
    return j["response"]
rows=get(f"standings?league={L}&season={S}")[0]["league"]["standings"][0]
isme=lambda n:any(k in n.lower() for k in ("duhok","dohuk","dahuk"))
me=next(t["team"]["id"] for t in rows if isme(t["team"]["name"]))
table=[dict(rank=t["rank"],name=t["team"]["name"],me=t["team"]["id"]==me,p=t["all"]["played"],w=t["all"]["win"],d=t["all"]["draw"],l=t["all"]["lose"],gf=t["all"]["goals"]["for"],ga=t["all"]["goals"]["against"],gd=t["goalsDiff"],pts=t["points"]) for t in rows]
fx=sorted(get(f"fixtures?team={me}&season={S}"),key=lambda f:f["fixture"]["timestamp"])
def m(f): return dict(id=f["fixture"]["id"],date=f["fixture"]["date"],home=f["teams"]["home"]["name"],away=f["teams"]["away"]["name"],hg=f["goals"]["home"],ag=f["goals"]["away"])
done=[m(f) for f in fx if f["fixture"]["status"]["short"] in ("FT","AET","PEN")]
nxt=[m(f) for f in fx if f["fixture"]["status"]["short"] in ("NS","TBD","1H","HT","2H")]
lineup,subs,title=[],[],""
if done:
    last=done[-1]
    for t in get(f"fixtures/lineups?fixture={last['id']}"):
        if t["team"]["id"]==me:
            pick=lambda k:[dict(n=p["player"]["number"] or 0,name=p["player"]["name"]) for p in t[k]]
            lineup,subs,title=pick("startXI"),pick("substitutes"),f"{last['home']} × {last['away']}"
json.dump(dict(next=nxt[:5],results=done[::-1][:6],table=table,lineup=lineup,subs=subs,lineupMatch=title),open("data.json","w"),ensure_ascii=False)

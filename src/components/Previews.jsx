import { useState, useEffect } from "react";
import { useInView } from "../hooks.js";
const Frame = ({ url, children }) => <div className="frame"><div className="chrome"><i /><i /><i /><span>{url}</span></div><div className="screen">{children}</div></div>;

export function Calculon() {
  const [pick, setPick] = useState(null);
  const doms = [["Algebra", "#e7e0ff"], ["Trigonometry", "#d6f5ee"], ["Coordinate Geometry", "#dbe9ff"], ["Calculus", "#ffe8d6"], ["Vectors & Matrices", "#ffdfee"], ["Probability & Stats", "#dff5e1"]];
  return <Frame url="calculon.app"><div className="cal">
    <div><h4>Practice math, one level at a time.</h4>
      <div className="tiles">{doms.map(([n, c]) => <div key={n} style={{ background: c }}><i />{n}</div>)}</div></div>
    <div className="quiz"><small>Try a question · Algebra</small><p>If x + 1/x = 3, what is x² + 1/x²?</p>
      {[5, 7, 9, 11].map((v, i) => <button key={v} className={pick === null ? "" : v === 7 ? "ok" : pick === v ? "no" : ""} onClick={() => setPick(v)}><b>{"ABCD"[i]}</b>{v}</button>)}</div>
    <div className="xp"><span>🔥 12-day streak</span><span>⚡ 2,480 XP</span><span>🏆 Leaderboard #4</span><span>946+ questions</span></div>
    <div className="levels">{["Foundation", "Standard", "Intermediate", "Hard", "Advanced"].map((l, i) => <span key={l}>{"●".repeat(i + 1)}<br />{l}</span>)}</div>
  </div></Frame>;
}
export function Job() {
  const [ref, seen] = useInView();
  return <Frame url="jobapplyagent"><div className="job" ref={ref}>
    <div className="side"><b>JobApplyAgent</b>{["Overview", "Resume", "Scout", "Match & tailor", "Prepare", "Track"].map((x, i) => <span key={x} className={i ? "" : "a"}>{x}</span>)}</div>
    <div className="main"><h5>Overview</h5>
      <div className="box"><div className="score"><strong>82</strong><div className="meter"><i style={{ width: seen ? "82%" : 0 }} /></div><small>resume score</small></div></div>
      <div className="box"><div><span>Backend Engineer Intern</span><em>91% match</em></div><div><span>Full-Stack Developer</span><em>84% match</em></div></div>
      <div className="box"><small>Applied 3 · Interview 1 · Offer 0</small></div></div>
  </div></Frame>;
}
export function TypeFight() {
  return <div className="tf"><h4>TYPE<b>FIGHT</b></h4><small>YOUR KEYBOARD IS A PAIR OF GLOVES</small>
    <div className="levels6">{[["ROOKIE", 30], ["AMATEUR", 45], ["PRO", 60], ["CHAMPION", 80], ["MASTER", 100], ["FINAL BOSS", 120]].map(([n, w]) => <div key={n}><b>{n}</b><i>{w} WPM</i></div>)}</div>
    <div className="typed"><span className="d">the quick brown </span><span className="e">f</span><span className="cur">ox</span><em>×4 combo</em></div></div>;
}
export function Focus() {
  const [s, setS] = useState(1800), [on, setOn] = useState(false);
  useEffect(() => { if (!on) return; const t = setInterval(() => setS((x) => (x > 0 ? x - 1 : 0)), 1000); return () => clearInterval(t); }, [on]);
  const mm = String(Math.floor(s / 60)).padStart(2, "0"), ss = String(s % 60).padStart(2, "0");
  return <Frame url="focusflow"><div className="focus">
    <div className="side"><b>FocusFlow</b>{["Dashboard", "Timer", "History", "Analytics"].map((x, i) => <span key={x} className={i ? "" : "a"}>{x}</span>)}</div>
    <div className="main"><h5>Focus dashboard</h5>
      <div className="fr"><div className="ring">{mm}:{ss}</div><div><div className="types">{["Learn", "Prepare", "Build", "Grow"].map((x, i) => <span key={x} className={i ? "" : "a"}>{x}</span>)}</div>
        <button className="go" onClick={() => setOn(!on)}>{on ? "Pause" : "Start focusing"}</button></div></div>
      <div className="bars">{[30, 55, 20, 70, 45, 85, 60, 40, 75, 50].map((h, i) => <i key={i} style={{ height: h + "%" }} />)}</div></div>
  </div></Frame>;
}

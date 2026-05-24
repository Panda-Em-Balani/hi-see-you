import { useState, useEffect, useRef } from "react";

// ─── Design Tokens ─────────────────────────────────────────────────────────────
const C = {
  bg:          "#edeae2",
  card:        "#F5F2EC",
  border:      "#D9D5CC",
  text:        "#2C2A26",
  muted:       "#6B6760",
  soft:        "#B5B0A8",
  accent:      "#6B5B47",
  accentLight: "#F5F2EC",
  warm:        "#9E7D5C",
  warmLight:   "#fdf0e4",
  sage:        "#5c8f6a", sageLight:  "#e8f2ec",
  rose:        "#b06070", roseLight:  "#fceef0",
  sky:         "#5878b0", skyLight:   "#edf2fc",
  gold:        "#b08840", goldLight:  "#fdf6e4",
  plum:        "#7a5898", plumLight:  "#f2edf8",
  teal:        "#3d8a8a", tealLight:  "#e6f4f4",
  positive:    "#4a8f5a", positiveBg: "#eaf4ee",
  negative:    "#b03040", negativeBg: "#fdeaec",
  neutral:     "#808080", neutralBg:  "#f2f2f2",
  crisis:      "#1a1a1a", crisisBg:   "#e5e5e5",
};

const EMO_CAT = {
  positive: { color: C.positive, bg: C.positiveBg, label: "Positive" },
  negative: { color: C.negative, bg: C.negativeBg, label: "Negative" },
  neutral:  { color: C.neutral,  bg: C.neutralBg,  label: "Neutral"  },
  crisis:   { color: C.crisis,   bg: C.crisisBg,   label: "Crisis"   },
};
const ec = (cat) => EMO_CAT[cat]?.color || C.muted;
const eb = (cat) => EMO_CAT[cat]?.bg    || C.card;

// ─── Icons ─────────────────────────────────────────────────────────────────────
const Ic = ({ n, size = 16, color = "currentColor", sw = 1.6 }) => {
  const s = { width: size, height: size, display: "inline-block", flexShrink: 0 };
  const p = { fill: "none", stroke: color, strokeWidth: sw, strokeLinecap: "round", strokeLinejoin: "round" };
  const icons = {
    home:     <svg style={s} viewBox="0 0 24 24"><path {...p} d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/><path {...p} d="M9 21V12h6v9"/></svg>,
    timeline: <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="6" cy="6" r="2"/><circle {...p} cx="6" cy="12" r="2"/><circle {...p} cx="6" cy="18" r="2"/><path {...p} d="M10 6h8M10 12h8M10 18h8"/></svg>,
    person:   <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="7" r="4"/><path {...p} d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>,
    plus:     <svg style={s} viewBox="0 0 24 24"><path {...p} d="M12 5v14M5 12h14"/></svg>,
    arrowL:   <svg style={s} viewBox="0 0 24 24"><path {...p} d="M19 12H5M5 12l7-7M5 12l7 7"/></svg>,
    arrowR:   <svg style={s} viewBox="0 0 24 24"><path {...p} d="M5 12h14M13 5l7 7-7 7"/></svg>,
    sparkle:  <svg style={s} viewBox="0 0 24 24"><path {...p} d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z"/></svg>,
    reflect:  <svg style={s} viewBox="0 0 24 24"><path {...p} d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
    phone:    <svg style={s} viewBox="0 0 24 24"><path {...p} d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1C8.6 20 4 15.4 4 5a1 1 0 011-1z"/></svg>,
    crown:    <svg style={s} viewBox="0 0 24 24"><path {...p} d="M2 17l3-8 4 5 3-9 3 9 4-5 3 8H2z"/><path {...p} d="M2 17h20"/></svg>,
    bell:     <svg style={s} viewBox="0 0 24 24"><path {...p} d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>,
    lock:     <svg style={s} viewBox="0 0 24 24"><rect {...p} x="3" y="11" width="18" height="11" rx="2"/><path {...p} d="M7 11V7a5 5 0 0110 0v4"/></svg>,
    chat:     <svg style={s} viewBox="0 0 24 24"><path {...p} d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
    doc:      <svg style={s} viewBox="0 0 24 24"><path {...p} d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path {...p} d="M14 2v6h6M16 13H8M16 17H8"/></svg>,
    chevron:  <svg style={s} viewBox="0 0 24 24"><path {...p} d="M9 18l6-6-6-6"/></svg>,
    sun:      <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="5"/><path {...p} d="M12 1v2M12 21v2M4.22 4.22l1.41 1.41M18.36 18.36l1.41 1.41M1 12h2M21 12h2M4.22 19.78l1.41-1.41M18.36 5.64l1.41-1.41"/></svg>,
    logout:   <svg style={s} viewBox="0 0 24 24"><path {...p} d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>,
    check:    <svg style={s} viewBox="0 0 24 24"><path {...p} d="M20 6L9 17l-5-5"/></svg>,
    fire:     <svg style={s} viewBox="0 0 24 24"><path {...p} d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 3z"/></svg>,
    journal:  <svg style={s} viewBox="0 0 24 24"><path {...p} d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path {...p} d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>,
    heart:    <svg style={s} viewBox="0 0 24 24"><path {...p} d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>,
    trophy:   <svg style={s} viewBox="0 0 24 24"><path {...p} d="M6 9H4a2 2 0 01-2-2V5h4M18 9h2a2 2 0 002-2V5h-4M12 17v4M8 21h8M3 5h18"/><path {...p} d="M6 5v4a6 6 0 0012 0V5"/></svg>,
    wind:     <svg style={s} viewBox="0 0 24 24"><path {...p} d="M3 8h11a3 3 0 100-6 3 3 0 000 6M3 16h13a3 3 0 110 6 3 3 0 010-6M3 12h16"/></svg>,
    edit:     <svg style={s} viewBox="0 0 24 24"><path {...p} d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path {...p} d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    send:     <svg style={s} viewBox="0 0 24 24"><line {...p} x1="22" y1="2" x2="11" y2="13"/><polygon {...p} points="22 2 15 22 11 13 2 9 22 2"/></svg>,
    camera:   <svg style={s} viewBox="0 0 24 24"><path {...p} d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle {...p} cx="12" cy="13" r="4"/></svg>,
    share:    <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="18" cy="5" r="3"/><circle {...p} cx="6" cy="12" r="3"/><circle {...p} cx="18" cy="19" r="3"/><path {...p} d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"/></svg>,
    eye:      <svg style={s} viewBox="0 0 24 24"><path {...p} d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle {...p} cx="12" cy="12" r="3"/></svg>,
    eyeOff:   <svg style={s} viewBox="0 0 24 24"><path {...p} d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line {...p} x1="1" y1="1" x2="23" y2="23"/></svg>,
    users:    <svg style={s} viewBox="0 0 24 24"><path {...p} d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle {...p} cx="9" cy="7" r="4"/><path {...p} d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
    trash:    <svg style={s} viewBox="0 0 24 24"><polyline {...p} points="3 6 5 6 21 6"/><path {...p} d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>,
    leaf:     <svg style={s} viewBox="0 0 24 24"><path {...p} d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 1-15-2"/></svg>,
    sunrise:  <svg style={s} viewBox="0 0 24 24"><path {...p} d="M17 18a5 5 0 00-10 0M12 2v4M4.22 10.22l2.83 2.83M1 18h2M21 18h2M19.78 10.22l-2.83 2.83M23 22H1M12 6a4 4 0 014 4"/></svg>,
    mail:     <svg style={s} viewBox="0 0 24 24"><path {...p} d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline {...p} points="22,6 12,13 2,6"/></svg>,
    upload:   <svg style={s} viewBox="0 0 24 24"><polyline {...p} points="16 16 12 12 8 16"/><line {...p} x1="12" y1="12" x2="12" y2="21"/><path {...p} d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3"/></svg>,
    whatsapp: <svg style={s} viewBox="0 0 24 24"><path {...p} d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>,
    sms:      <svg style={s} viewBox="0 0 24 24"><path {...p} d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/><path {...p} d="M8 10h8M8 14h4"/></svg>,
    warning:  <svg style={s} viewBox="0 0 24 24"><path {...p} d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><path {...p} d="M12 9v4M12 17h.01"/></svg>,
    // emotion icons
    peaceful:    <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M9 12c0 1.66 1.34 3 3 3s3-1.34 3-3"/><path {...p} d="M9 9h.01M15 9h.01"/></svg>,
    grateful:    <svg style={s} viewBox="0 0 24 24"><path {...p} d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>,
    happy:       <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M8 13s1.5 3 4 3 4-3 4-3"/><path {...p} d="M9 9h.01M15 9h.01"/></svg>,
    hopeful:     <svg style={s} viewBox="0 0 24 24"><path {...p} d="M12 2L8 8H3l4 4-2 6 7-4 7 4-2-6 4-4h-5L12 2z"/></svg>,
    thrilled:    <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M8 12s1.5 4 4 4 4-4 4-4"/><path {...p} d="M9 8.5c.3-.5.7-.5 1 0M14 8.5c.3-.5.7-.5 1 0"/></svg>,
    giggly:      <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M7 12s2 4 5 4 5-4 5-4"/><path {...p} d="M8 8c.5.5 1.5.5 2 0M14 8c.5.5 1.5.5 2 0"/></svg>,
    content:     <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M9 13s1 2 3 2 3-2 3-2"/><path {...p} d="M9 9h.01M15 9h.01"/></svg>,
    proud:       <svg style={s} viewBox="0 0 24 24"><path {...p} d="M12 2l3 7h7l-5.5 4 2 7L12 17l-6.5 3 2-7L2 9h7l3-7z"/></svg>,
    anxious:     <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M8 15s1-1 4-1 4 1 4 1"/><path {...p} d="M9 9.5c.5-1 2-1 2 0s-2 1-2 0M15 9.5c-.5-1-2-1-2 0s2 1 2 0"/></svg>,
    overwhelmed: <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M8 15s1-2 4-2 4 2 4 2"/><path {...p} d="M8 9l2 2M14 9l2 2"/></svg>,
    scared:      <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M8 15s1-1 4-1 4 1 4 1"/><path {...p} d="M9 8c-.5 1 0 2.5 0 2.5s.5-1.5 1-1.5M15 8c.5 1 0 2.5 0 2.5s-.5-1.5-1-1.5"/></svg>,
    restless:    <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M8 12c1-2 2-3 4-3s3 1 4 3"/></svg>,
    sad:         <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M16 16s-1.5-2-4-2-4 2-4 2"/><path {...p} d="M9 9h.01M15 9h.01"/></svg>,
    melancholy:  <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M8 15c1-2 6-2 8 0"/><path {...p} d="M10 12c.5 1 .5 2 0 2M14 12c-.5 1-.5 2 0 2"/></svg>,
    lonely:      <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="7" r="4"/><path {...p} d="M4 21v-1a8 8 0 0116 0v1"/><path {...p} d="M20 13l2 2-2 2"/></svg>,
    hopeless:    <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M8 16s1-3 4-3 4 3 4 3"/><path {...p} d="M10 9l-1-2M14 9l1-2"/></svg>,
    disappointed:<svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M16 17s-1.5-3-4-3-4 3-4 3"/><path {...p} d="M8 6l2 2M14 6l2 2"/></svg>,
    angry:       <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M16 16s-1.5-2-4-2-4 2-4 2"/><path {...p} d="M8 9l2 1M16 9l-2 1"/></svg>,
    disgusted:   <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M8 16s2-1 4-1 4 1 4 1"/><path {...p} d="M11 13h2"/></svg>,
    imploding:   <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M8 8l8 8M16 8l-8 8"/></svg>,
    guilty:      <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M9 16s1-2 3-2 3 2 3 2"/><path {...p} d="M9 9.5l1 1-1 1M14 9.5l1 1-1 1"/></svg>,
    shame:       <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M9 15s1-1 3-1 3 1 3 1"/><path {...p} d="M12 9v5"/></svg>,
    confused:    <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M9 9c0-1.5 2.5-2.5 3.5-.5s-1 3-1 3"/><path {...p} d="M12 16h.01"/></svg>,
    numb:        <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M8 13h8"/><path {...p} d="M9 9h.01M15 9h.01"/></svg>,
    tired:       <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M8 14s1 1 4 1 4-1 4-1"/><path {...p} d="M8 9.5c1 0 2 .5 2 .5M14 9.5c1 0 2 .5 2 .5"/></svg>,
    empty:       <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M9 9h.01M15 9h.01"/><path {...p} d="M9 15h6"/></svg>,
    crisis1:     <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M12 8v4M12 16h.01"/></svg>,
    crisis2:     <svg style={s} viewBox="0 0 24 24"><path {...p} d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><path {...p} d="M12 9v4M12 17h.01"/></svg>,
    tooth:       <svg style={s} viewBox="0 0 24 24"><path {...p} d="M12 5c-3 0-6 2-6 5 0 4 2 10 4 10 1 0 1-2 2-2s1 2 2 2c2 0 4-6 4-10 0-3-3-5-6-5z"/></svg>,
    bed:         <svg style={s} viewBox="0 0 24 24"><path {...p} d="M2 4v16M2 8h20v12M2 8c0-2 1-4 4-4h8c3 0 4 2 4 4"/></svg>,
    droplet:     <svg style={s} viewBox="0 0 24 24"><path {...p} d="M12 2C6 10 6 14 12 22c6-8 6-12 0-20z"/></svg>,
    utensils:    <svg style={s} viewBox="0 0 24 24"><path {...p} d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2M7 2v20M21 15V2a5 5 0 00-5 5v6h5zM21 22v-7"/></svg>,
    outdoor:     <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="4"/><path {...p} d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>,
    smile_i:     <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M8 13s1.5 2 4 2 4-2 4-2"/></svg>,
    helping:     <svg style={s} viewBox="0 0 24 24"><path {...p} d="M18 11V6a2 2 0 00-4 0M14 10V4a2 2 0 00-4 0v2M10 10.5V6a2 2 0 00-4 0v8"/><path {...p} d="M18 11a2 2 0 114 0v3a8 8 0 01-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 012.83-2.82L7 15"/></svg>,
    hand_stop:   <svg style={s} viewBox="0 0 24 24"><path {...p} d="M18 11V6a2 2 0 00-4 0M14 10V4a2 2 0 00-4 0v2M10 10.5V6a2 2 0 00-4 0v8l-3.6-3.6a2 2 0 00-2.83 2.82l3.6 3.6C5.5 19.14 7.2 20 10 20h2a8 8 0 008-8v-1a2 2 0 00-4 0z"/></svg>,
    lightning:   <svg style={s} viewBox="0 0 24 24"><polygon {...p} points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    pill:        <svg style={s} viewBox="0 0 24 24"><path {...p} d="M10.5 20.5L3.5 13.5a5 5 0 017-7l7 7a5 5 0 01-7 7z"/><path {...p} d="M8.5 8.5l7 7"/></svg>,
    walk:        <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="4" r="2"/><path {...p} d="M15 20l-2-5-3 2-1.5 3.5M9 12l1-4 3 2 2-3"/></svg>,
    shirt:       <svg style={s} viewBox="0 0 24 24"><path {...p} d="M20.38 3.46L16 2a4 4 0 01-8 0L3.62 3.46a2 2 0 00-1.34 2.23l.58 3.57a1 1 0 00.99.86H6v10h12V10h2.15a1 1 0 00.99-.86l.58-3.57a2 2 0 00-1.34-2.23z"/></svg>,
    handshake:   <svg style={s} viewBox="0 0 24 24"><path {...p} d="M20.42 4.58a5.4 5.4 0 00-7.65 0l-.77.78-.77-.78a5.4 5.4 0 00-7.65 7.65l8.42 8.42 8.42-8.42a5.4 5.4 0 000-7.65z"/></svg>,
  };
  return icons[n] || <svg style={s} viewBox="0 0 24 24"><circle {...p} cx="12" cy="12" r="9" /></svg>;
};

// ─── Data ──────────────────────────────────────────────────────────────────────
const DEFAULT_EMOTIONS = [
  { label: "Peaceful",     icon: "peaceful",     cat: "positive", custom: false },
  { label: "Grateful",     icon: "grateful",     cat: "positive", custom: false },
  { label: "Happy",        icon: "happy",        cat: "positive", custom: false },
  { label: "Thrilled",     icon: "thrilled",     cat: "positive", custom: false },
  { label: "Giggly",       icon: "giggly",       cat: "positive", custom: false },
  { label: "Content",      icon: "content",      cat: "positive", custom: false },
  { label: "Hopeful",      icon: "hopeful",      cat: "positive", custom: false },
  { label: "Proud",        icon: "proud",        cat: "positive", custom: false },
  { label: "Anxious",      icon: "anxious",      cat: "negative", custom: false },
  { label: "Overwhelmed",  icon: "overwhelmed",  cat: "negative", custom: false },
  { label: "Scared",       icon: "scared",       cat: "negative", custom: false },
  { label: "Sad",          icon: "sad",          cat: "negative", custom: false },
  { label: "Angry",        icon: "angry",        cat: "negative", custom: false },
  { label: "Disgusted",    icon: "disgusted",    cat: "negative", custom: false },
  { label: "Imploding",    icon: "imploding",    cat: "negative", custom: false },
  { label: "Guilty",       icon: "guilty",       cat: "negative", custom: false },
  { label: "Shame",        icon: "shame",        cat: "negative", custom: false },
  { label: "Disappointed", icon: "disappointed", cat: "negative", custom: false },
  { label: "Restless",     icon: "restless",     cat: "negative", custom: false },
  { label: "Lonely",       icon: "lonely",       cat: "negative", custom: false },
  { label: "Confused",     icon: "confused",     cat: "neutral",  custom: false },
  { label: "Numb",         icon: "numb",         cat: "neutral",  custom: false },
  { label: "Tired",        icon: "tired",        cat: "neutral",  custom: false },
  { label: "Melancholy",   icon: "melancholy",   cat: "neutral",  custom: false },
  { label: "Empty",        icon: "empty",        cat: "neutral",  custom: false },
  { label: "Hopeless",     icon: "hopeless",     cat: "neutral",  custom: false },
  { label: "I want to disappear",     icon: "crisis1", cat: "crisis", custom: false },
  { label: "I don't want to be here", icon: "crisis2", cat: "crisis", custom: false },
];

const DEFAULT_WINS = [
  { text: "Brushed my teeth",      icon: "tooth"     },
  { text: "Made my bed",           icon: "bed"       },
  { text: "Drank water",           icon: "droplet"   },
  { text: "Ate something",         icon: "utensils"  },
  { text: "Went outside",          icon: "outdoor"   },
  { text: "Smiled at a stranger",  icon: "smile_i"   },
  { text: "Said thank you",        icon: "handshake" },
  { text: "Called someone I love", icon: "phone"     },
  { text: "Owned up to a mistake", icon: "heart"     },
  { text: "Got dressed",           icon: "shirt"     },
  { text: "Let myself rest",       icon: "leaf"      },
  { text: "Asked for help",        icon: "helping"   },
  { text: "Said no when needed",   icon: "hand_stop" },
  { text: "Did one hard thing",    icon: "lightning" },
  { text: "Took my meds",          icon: "pill"      },
  { text: "Took a walk",           icon: "walk"      },
];

const UAE_EMERGENCY = [
  { id: "uae1", name: "Estijaba Mental Health", relation: "Hotline",   number: "8004673",      email: "", system: true },
  { id: "uae2", name: "Dubai Police",           relation: "Emergency", number: "999",          email: "", system: true },
  { id: "uae3", name: "Rashid Hospital Crisis", relation: "Hospital",  number: "+97142192000", email: "", system: true },
  { id: "uae4", name: "Befrienders UAE",        relation: "Hotline",   number: "+97143910673", email: "", system: true },
];

const BREATHER_STEPS = [
  { phase: "Breathe in",  secs: 4, color: C.sage, hint: "Slowly fill your lungs through your nose" },
  { phase: "Hold",        secs: 4, color: C.sky,  hint: "Hold gently — no tension" },
  { phase: "Breathe out", secs: 6, color: C.rose, hint: "Release slowly through your mouth" },
  { phase: "Rest",        secs: 2, color: C.gold, hint: "You're doing beautifully." },
];

const PRICING = { monthly: 29, yearly: 199, lifetime: 349 };

const uid = () => Math.random().toString(36).slice(2);
const pad = (n) => String(n).padStart(2, "0");
const timeStr = (d = new Date()) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
const dateLabel = (d) => new Date(d).toLocaleDateString("en-AE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const isNight = () => { const h = new Date().getHours(); return h >= 20 || h < 6; };

const CK_RIVER = ["positive", "negative", "neutral", "crisis"];

const makeDemoLogs = () => {
  const emosBycat = {
    positive: ["Peaceful", "Happy", "Grateful", "Hopeful", "Content", "Proud"],
    negative: ["Anxious", "Overwhelmed", "Sad", "Angry", "Scared", "Lonely", "Imploding"],
    neutral:  ["Numb", "Tired", "Confused", "Empty", "Melancholy"],
    crisis:   ["I want to disappear"],
  };
  const notes = ["Had a rough morning but pulled through", "Didn't want to get out of bed", "Called a friend, felt a little better", "Work was really hard today", "Couldn't stop overthinking", "A small moment of peace", "Felt seen for the first time in a while", ""];
  const winPools = [["Drank water", "Made my bed"], ["Brushed my teeth"], ["Drank water", "Ate something", "Went outside"], ["Took my meds"], []];
  const logs = [];
  for (let d = 59; d >= 0; d--) {
    const count = Math.floor(Math.random() * 3) + 1;
    for (let j = 0; j < count; j++) {
      const date = new Date(); date.setDate(date.getDate() - d);
      date.setHours(7 + j * 5 + Math.floor(Math.random() * 2), Math.floor(Math.random() * 60));
      const cat = d < 4 && j === 0 && Math.random() > 0.65 ? "crisis" : Math.random() > 0.55 ? "negative" : Math.random() > 0.5 ? "neutral" : "positive";
      const eLabel = emosBycat[cat][Math.floor(Math.random() * emosBycat[cat].length)];
      const emo = DEFAULT_EMOTIONS.find((e) => e.label === eLabel) || DEFAULT_EMOTIONS[0];
      logs.push({ id: uid(), time: date.toISOString(), emotion: emo, intensity: Math.floor(Math.random() * 7) + 2, note: notes[Math.floor(Math.random() * notes.length)], wins: winPools[Math.floor(Math.random() * winPools.length)], photo: null });
    }
  }
  return logs;
};

// ─── Styles ────────────────────────────────────────────────────────────────────
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  body{background:${C.bg};}
  ::-webkit-scrollbar{width:3px;}
  ::-webkit-scrollbar-thumb{background:${C.soft};border-radius:10px;}
  textarea,input{font-family:'DM Sans',sans-serif;outline:none;border:none;}
  textarea{resize:none;} button{cursor:pointer;font-family:'DM Sans',sans-serif;}
  .fu{animation:fu .4s cubic-bezier(.16,1,.3,1) both;}
  @keyframes fu{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
  .sr{animation:sr .35s cubic-bezier(.16,1,.3,1) both;}
  @keyframes sr{from{opacity:0;transform:translateX(18px)}to{opacity:1;transform:translateX(0)}}
  .si{animation:si .3s cubic-bezier(.34,1.56,.64,1) both;}
  @keyframes si{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:scale(1)}}
  .press{transition:transform .12s,opacity .12s;} .press:active{transform:scale(.97);opacity:.88;}
  .chip{transition:all .14s;} .chip:active{transform:scale(.95);}
  .pd{animation:pd 1.4s infinite ease-in-out;}
  @keyframes pd{0%,80%,100%{transform:translateY(0);opacity:.4}40%{transform:translateY(-5px);opacity:1}}
  .rr{animation:rr 2s ease-out infinite;}
  @keyframes rr{0%{transform:scale(1);opacity:.4}100%{transform:scale(2.1);opacity:0}}
  .grain{position:fixed;inset:0;pointer-events:none;opacity:.016;
    background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    background-size:200px;z-index:999;}
  input::placeholder,textarea::placeholder{color:${C.soft};}
  .msg-in{animation:fu .3s both;}
  .fo{animation:fo .3s both;} @keyframes fo{from{opacity:0}to{opacity:1}}
`;

// ─── Card (Border Style D) ─────────────────────────────────────────────────────
function Card({ children, style, className = "", onClick }) {
  return (
    <div onClick={onClick} className={`press ${className}`} style={{
      background: C.card, borderRadius: 18,
      border: "1px solid #B8B2A6",
      borderTop: "1px solid rgba(255,255,255,0.9)",
      boxShadow: "inset 0 2px 4px rgba(44,42,38,.07),0 1px 2px rgba(255,255,255,0.8)",
      padding: 18, ...style,
    }}>{children}</div>
  );
}

// ─── Auth Screen ───────────────────────────────────────────────────────────────
function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState("welcome");
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [pass, setPass] = useState("");
  const [returning, setReturning] = useState(false);

  const go = () => {
    if (!email || !pass) return;
    const wasHealed = email.includes("+healed") || returning;
    onAuth({ name: name || email.split("@")[0], email, premium: true, shared: [], personalNote: "", wasHealed, emergencyContacts: [...UAE_EMERGENCY], notifyContacts: [] });
  };

  return (
    <div style={{ minHeight: "100dvh", background: C.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 28, maxWidth: 420, margin: "0 auto" }}>
      <style>{STYLES}</style>
      <div className="grain" />
      <div className="fu" style={{ textAlign: "center", marginBottom: 36 }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", margin: "0 auto 16px", background: "radial-gradient(circle at 38% 38%,#eeddc8,#c4a070)", boxShadow: "0 8px 36px rgba(160,120,70,.28)" }} />
        <div style={{ fontFamily: "'Lora',serif", fontSize: 26, fontWeight: 600, color: C.text }}>HI, SEE YOU.</div>
        <div style={{ fontSize: 13, color: C.muted, marginTop: 6, lineHeight: 1.8, maxWidth: 240, margin: "6px auto 0" }}>I see you. I see you trying.<br />And I'll see you when you're healed.</div>
      </div>

      {mode === "welcome" && (
        <div className="fu" style={{ width: "100%" }}>
          {[
            { label: "Continue with Google", bg: "#fff", border: C.border, color: C.text, icon: <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg> },
            { label: "Continue with Apple", bg: C.text, border: C.text, color: "#fff", icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="#fff"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" /></svg> },
          ].map((b) => (
            <button key={b.label} onClick={go} style={{ width: "100%", padding: "13px 20px", borderRadius: 14, background: b.bg, border: `1.5px solid ${b.border}`, color: b.color, fontSize: 14, fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 10 }}>
              {b.icon}{b.label}
            </button>
          ))}
          <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "14px 0" }}><div style={{ flex: 1, height: 1, background: C.border }} /><span style={{ fontSize: 12, color: C.muted }}>or</span><div style={{ flex: 1, height: 1, background: C.border }} /></div>
          <button onClick={() => setMode("login")} style={{ width: "100%", padding: 13, borderRadius: 14, background: C.accent, border: "none", color: "#fff", fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Sign in with Email</button>
          <button onClick={() => setMode("signup")} style={{ width: "100%", padding: 13, borderRadius: 14, background: "transparent", border: `1.5px solid ${C.border}`, color: C.accent, fontSize: 14, fontWeight: 600, marginBottom: 14 }}>Create Account</button>
          <button onClick={() => { setReturning(true); setMode("login"); }} style={{ background: "none", border: "none", color: C.muted, fontSize: 12, width: "100%", textDecoration: "underline" }}>returning after healing? sign in here</button>
        </div>
      )}

      {(mode === "login" || mode === "signup") && (
        <div className="fu" style={{ width: "100%" }}>
          {returning && (
            <div style={{ background: C.warmLight, border: `1px solid #edd8be`, borderRadius: 14, padding: "14px 16px", marginBottom: 16 }}>
              <div style={{ fontFamily: "'Lora',serif", fontSize: 15, fontWeight: 600, color: C.text, marginBottom: 4 }}>welcome back.</div>
              <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.65 }}>We're so glad you're here. Sign in and we'll ask if you'd like to upload your old report, or start completely fresh.</div>
            </div>
          )}
          {mode === "signup" && <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" style={{ width: "100%", background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: "13px 16px", fontSize: 14, marginBottom: 10, color: C.text }} />}
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" style={{ width: "100%", background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: "13px 16px", fontSize: 14, marginBottom: 10, color: C.text }} />
          <input value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Password" type="password" style={{ width: "100%", background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: "13px 16px", fontSize: 14, marginBottom: 16, color: C.text }} />
          <button onClick={go} style={{ width: "100%", padding: 14, borderRadius: 14, background: C.accent, border: "none", color: "#fff", fontSize: 15, fontWeight: 700, marginBottom: 12 }}>{mode === "login" ? (returning ? "continue" : "Sign In") : "Create Account"}</button>
          <button onClick={() => { setMode("welcome"); setReturning(false); }} style={{ background: "none", border: "none", color: C.muted, fontSize: 13, width: "100%" }}>← Back</button>
        </div>
      )}
      <div style={{ marginTop: 22, fontSize: 11, color: C.soft, textAlign: "center", lineHeight: 1.6 }}>Your data is yours alone — encrypted and private.</div>
    </div>
  );
}

// ─── Returned Healed Modal ─────────────────────────────────────────────────────
function ReturnedHealedModal({ user, onUpload, onFresh, onSkip }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: C.bg, zIndex: 95, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 28, maxWidth: 480, margin: "0 auto" }}>
      <style>{STYLES}</style>
      <div className="fu" style={{ width: "100%" }}>
        <div style={{ width: 60, height: 60, borderRadius: "50%", background: "radial-gradient(circle at 38% 38%,#eeddc8,#c4a070)", margin: "0 auto 18px", boxShadow: "0 6px 24px rgba(160,120,70,.22)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Ic n="sunrise" size={28} color="#8B6540" />
        </div>
        <div style={{ fontFamily: "'Lora',serif", fontSize: 22, fontWeight: 600, color: C.text, textAlign: "center", marginBottom: 8 }}>welcome back, {user.name}.</div>
        <div style={{ fontSize: 14, color: C.muted, textAlign: "center", lineHeight: 1.8, marginBottom: 28 }}>We see you returned. Life sometimes calls us back — and that's okay. There is no shame in needing support again.</div>
        <div style={{ background: C.warmLight, border: `1px solid #edd8be`, borderRadius: 16, padding: 16, marginBottom: 12 }}>
          <div style={{ fontWeight: 600, fontSize: 14, color: C.text, marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}><Ic n="upload" size={15} color={C.warm} /> Restore your previous journey</div>
          <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.65, marginBottom: 10 }}>Upload the PDF report we sent you when you healed. We'll use it as context — so you don't have to start from zero.</div>
          <label style={{ display: "flex", alignItems: "center", gap: 10, border: `1.5px dashed ${C.warm}`, borderRadius: 12, padding: "12px 14px", cursor: "pointer", background: "rgba(255,255,255,.5)" }}>
            <Ic n="upload" size={18} color={C.warm} />
            <span style={{ fontSize: 13, color: C.warm, fontWeight: 600 }}>Upload previous report (PDF)</span>
            <input type="file" accept=".pdf" onChange={onUpload} style={{ display: "none" }} />
          </label>
        </div>
        <button onClick={onFresh} style={{ width: "100%", padding: 14, borderRadius: 14, background: C.accent, border: "none", color: "#fff", fontSize: 15, fontWeight: 600, marginBottom: 10 }}>start fresh — new chapter</button>
        <button onClick={onSkip} style={{ width: "100%", padding: 12, borderRadius: 14, background: "none", border: `1px solid ${C.border}`, color: C.muted, fontSize: 13 }}>decide later</button>
      </div>
    </div>
  );
}

// ─── Personal Note ─────────────────────────────────────────────────────────────
function PersonalNote({ note, onSave }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(note || "");
  const DEFAULT = "If the person you care for the most in the world is going through what you are experiencing now, what would you tell them?";
  const save = () => { onSave(draft); setEditing(false); };

  if (editing) return (
    <div style={{ background: C.card, borderRadius: 18, border: `1.5px solid ${C.accent}`, padding: 18, marginBottom: 14 }}>
      <div style={{ fontSize: 11, color: C.accent, letterSpacing: 0.5, marginBottom: 8, textTransform: "uppercase", fontWeight: 600 }}>your words to yourself</div>
      <textarea value={draft} onChange={(e) => setDraft(e.target.value)} autoFocus rows={4}
        style={{ width: "100%", background: "transparent", fontSize: 14, color: C.text, lineHeight: 1.75 }} placeholder={DEFAULT} />
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button onClick={save} style={{ flex: 1, padding: 10, borderRadius: 12, background: C.accent, border: "none", color: "#fff", fontSize: 13, fontWeight: 700 }}>save</button>
        <button onClick={() => { setDraft(note || ""); setEditing(false); }} style={{ padding: "10px 14px", borderRadius: 12, background: C.bg, border: `1px solid ${C.border}`, color: C.muted, fontSize: 13 }}>cancel</button>
      </div>
    </div>
  );

  return (
    <div style={{ background: isNight() ? "#1c1812" : C.warmLight, borderRadius: 18, border: `1px solid ${isNight() ? "#342e22" : "#edd8be"}`, padding: 18, marginBottom: 14, position: "relative" }}>
      <button onClick={() => setEditing(true)} style={{ position: "absolute", top: 14, right: 14, background: "none", border: "none", padding: 4, opacity: 0.4 }}><Ic n="edit" size={15} color={isNight() ? "#c8b888" : C.warm} /></button>
      <div style={{ fontSize: 11, color: isNight() ? "#887060" : C.muted, letterSpacing: 0.5, marginBottom: 8, textTransform: "uppercase", fontWeight: 600 }}>to yourself</div>
      <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.85, color: isNight() ? "#b09878" : note ? C.text : C.muted, paddingRight: 24 }}>{note || DEFAULT}</div>
    </div>
  );
}

// ─── River Mood Map ────────────────────────────────────────────────────────────
function getMonWeekStart(d) {
  const c = new Date(d); const dow = c.getDay() || 7;
  c.setDate(c.getDate() - (dow - 1)); return c;
}
function getWeekNum(d) {
  const f = new Date(d.getFullYear(), d.getMonth(), 1);
  return Math.ceil((d.getDate() + (f.getDay() || 7) - 1) / 7);
}
function makeProportionalGrad(counts) {
  const total = CK_RIVER.reduce((a, k) => a + (counts[k] || 0), 0);
  if (!total) return null;
  const segs = CK_RIVER.map((k) => ({ color: EMO_CAT[k].color, pct: Math.round((counts[k] || 0) / total * 100) })).filter((s) => s.pct > 0);
  if (!segs.length) return null;
  if (segs.length === 1) return { grad: segs[0].color, border: segs[0].color + "55" };
  const stops = []; let pos = 0; const blend = 7;
  segs.forEach((seg, i) => {
    const end = pos + seg.pct;
    if (i === 0) { stops.push(`${seg.color} ${pos}%`); stops.push(`${seg.color} ${Math.max(pos, end - blend)}%`); }
    else if (i === segs.length - 1) { stops.push(`${seg.color} ${Math.min(end, pos + blend)}%`); stops.push(`${seg.color} ${end}%`); }
    else { stops.push(`${seg.color} ${Math.min(end, pos + blend)}%`); stops.push(`${seg.color} ${Math.max(pos, end - blend)}%`); }
    pos = end;
  });
  const dom = segs.reduce((a, b) => b.pct > a.pct ? b : a);
  return { grad: `linear-gradient(to bottom,${stops.join(",")})`, border: dom.color + "55" };
}
function sumCounts(arr) {
  const s = { positive: 0, negative: 0, neutral: 0, crisis: 0 };
  arr.forEach((c) => { if (c) CK_RIVER.forEach((k) => s[k] += (c[k] || 0)); }); return s;
}

function RiverMoodMap({ logs }) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const [view, setView] = useState("week");
  const [wkStart, setWkStart] = useState(() => getMonWeekStart(today));
  const [moStart, setMoStart] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [dayModal, setDayModal] = useState(null);

  function dayCounts(d) {
    const dl = logs.filter((l) => l.emotion && new Date(l.time).toDateString() === d.toDateString());
    if (!dl.length) return null;
    const c = { positive: 0, negative: 0, neutral: 0, crisis: 0 };
    dl.forEach((l) => c[l.emotion.cat] = (c[l.emotion.cat] || 0) + 1);
    return c;
  }

  const arrowStyle = (disabled) => ({
    width: 34, height: 34, borderRadius: "50%",
    background: disabled ? "#B5B0A8" : "#2C2A26",
    border: "none", color: "#F5F2EC", fontSize: 16,
    display: "flex", alignItems: "center", justifyContent: "center",
    flexShrink: 0, cursor: disabled ? "default" : "pointer",
    boxShadow: disabled ? "none" : "0 2px 6px rgba(44,42,38,.3)", opacity: 1,
  });

  const periodLabel = view === "week"
    ? `${wkStart.toLocaleDateString("en-AE", { month: "long" })}  ·  Week ${getWeekNum(wkStart)}`
    : moStart.toLocaleDateString("en-AE", { month: "long", year: "numeric" });
  const periodSub = view === "week" ? `${wkStart.getFullYear()}  ·  tap for month view` : "tap to return to week view";

  const nextWkStart = new Date(wkStart); nextWkStart.setDate(nextWkStart.getDate() + 7);
  const nextMoStart = new Date(moStart); nextMoStart.setMonth(nextMoStart.getMonth() + 1);
  const nextDisabled = view === "week" ? nextWkStart > today : nextMoStart > today;

  function handlePrev() {
    if (view === "week") { const d = new Date(wkStart); d.setDate(d.getDate() - 7); setWkStart(d); }
    else { const d = new Date(moStart); d.setMonth(d.getMonth() - 1); setMoStart(d); }
  }
  function handleNext() {
    if (view === "week" && !nextDisabled) { const d = new Date(wkStart); d.setDate(d.getDate() + 7); setWkStart(d); }
    else if (view === "month" && !nextDisabled) { const d = new Date(moStart); d.setMonth(d.getMonth() + 1); setMoStart(d); }
  }
  function handlePeriod() {
    if (view === "week") { setMoStart(new Date(wkStart.getFullYear(), wkStart.getMonth(), 1)); setView("month"); }
    else { setWkStart(getMonWeekStart(today)); setView("week"); }
  }

  function PctBreakdown({ sum }) {
    const total = CK_RIVER.reduce((a, k) => a + (sum[k] || 0), 0);
    if (!total) return <div style={{ fontSize: 10, color: C.soft, marginTop: 8 }}>no logs this period</div>;
    return (
      <div style={{ marginTop: 10, paddingTop: 10, borderTop: `1px solid ${C.border}` }}>
        <div style={{ fontSize: 8, letterSpacing: ".1em", textTransform: "uppercase", color: C.soft, marginBottom: 5 }}>breakdown</div>
        <div style={{ display: "flex", borderRadius: 99, overflow: "hidden", height: 5, marginBottom: 7, background: C.border }}>
          {CK_RIVER.map((k) => sum[k] > 0 && <div key={k} style={{ flex: sum[k], background: EMO_CAT[k].color, opacity: 0.8 }} />)}
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {CK_RIVER.map((k) => sum[k] > 0 && (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 9, color: C.muted }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: EMO_CAT[k].color }} />
              {EMO_CAT[k].label} {Math.round(sum[k] / total * 100)}%
            </div>
          ))}
        </div>
      </div>
    );
  }

  function WeekView() {
    const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(wkStart); d.setDate(d.getDate() + i); return d; });
    const DN = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const sum = sumCounts(days.map((d) => dayCounts(d)));
    return (
      <>
        <div style={{ display: "flex", gap: 5, height: 64 }}>
          {days.map((d, i) => {
            const isToday = d.toDateString() === today.toDateString();
            const isFuture = d > today;
            const c = dayCounts(d);
            const g = c && !isFuture ? makeProportionalGrad(c) : null;
            return (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                <div onClick={() => g && c ? setDayModal({ key: d.toDateString(), counts: c }) : undefined}
                  style={{ width: "100%", flex: 1, borderRadius: 7, background: g ? g.grad : C.bg, border: `1.5px solid ${g ? g.border : C.border}`, outline: isToday ? `2.5px solid ${C.accent}` : undefined, outlineOffset: isToday ? 2 : undefined, cursor: g ? "pointer" : "default", overflow: "hidden" }} />
                <div style={{ fontSize: 8, color: isToday ? C.accent : C.soft, fontWeight: isToday ? 500 : 400, lineHeight: 1 }}>{DN[i]}</div>
              </div>
            );
          })}
        </div>
        <PctBreakdown sum={sum} />
      </>
    );
  }

  function MonthView() {
    const yr = moStart.getFullYear(), mo = moStart.getMonth();
    const firstDow = new Date(yr, mo, 1).getDay() || 7;
    const lastDay = new Date(yr, mo + 1, 0).getDate();
    const DH = ["M", "T", "W", "T", "F", "S", "S"];
    const allD = [];
    for (let day = 1; day <= lastDay; day++) { const d = new Date(yr, mo, day); if (d <= today) allD.push(dayCounts(d)); }
    const sum = sumCounts(allD);
    return (
      <>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 3 }}>
          {DH.map((d, i) => <div key={i} style={{ fontSize: 8, color: C.soft, textAlign: "center", paddingBottom: 4 }}>{d}</div>)}
          {Array.from({ length: firstDow - 1 }, (_, i) => <div key={`gap-${i}`} />)}
          {Array.from({ length: lastDay }, (_, i) => {
            const day = i + 1; const d = new Date(yr, mo, day);
            const isFuture = d > today; const isToday = d.toDateString() === today.toDateString();
            const c = dayCounts(d); const g = c && !isFuture ? makeProportionalGrad(c) : null;
            return (
              <div key={day} onClick={() => g && c ? setDayModal({ key: d.toDateString(), counts: c }) : undefined}
                style={{ borderRadius: 7, aspectRatio: "1", display: "flex", alignItems: "center", justifyContent: "center", background: g ? g.grad : C.bg, border: `1px solid ${g ? g.border : C.border}`, outline: isToday ? `2.5px solid ${C.accent}` : undefined, outlineOffset: isToday ? 1 : undefined, opacity: isFuture ? 0.35 : 1, cursor: g && !isFuture ? "pointer" : "default", overflow: "hidden" }}>
                <div style={{ fontSize: 9, fontWeight: 500, color: (!c || isFuture) ? C.soft : C.text, position: "relative", zIndex: 2, textShadow: "0 0 4px rgba(255,255,255,.85)" }}>{day}</div>
              </div>
            );
          })}
        </div>
        <PctBreakdown sum={sum} />
      </>
    );
  }

  function DayModal() {
    if (!dayModal) return null;
    const { key, counts } = dayModal;
    const d = new Date(key);
    const total = CK_RIVER.reduce((a, k) => a + (counts[k] || 0), 0);
    const g = makeProportionalGrad(counts);
    const crisisPct = Math.round((counts.crisis || 0) / total * 100);
    return (
      <div onClick={() => setDayModal(null)} style={{ position: "fixed", inset: 0, background: "rgba(44,42,38,.5)", zIndex: 100, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
        <div onClick={(e) => e.stopPropagation()} style={{ background: C.card, borderRadius: "20px 20px 0 0", padding: "16px 18px 36px", width: "100%", maxWidth: 480, borderTop: `1.5px solid ${C.border}` }}>
          <div style={{ width: 36, height: 3, background: C.border, borderRadius: 99, margin: "0 auto 14px" }} />
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 9, letterSpacing: ".1em", textTransform: "uppercase", color: C.warm, marginBottom: 3 }}>{d.toLocaleDateString("en-AE", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</div>
              <div style={{ fontFamily: "'Lora',serif", fontSize: 16, color: C.text }}>day summary</div>
            </div>
            <button onClick={() => setDayModal(null)} style={{ width: 26, height: 26, borderRadius: "50%", background: C.text, border: "none", color: C.card, fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>✕</button>
          </div>
          {g && <div style={{ height: 6, borderRadius: 99, background: g.grad, marginBottom: 12 }} />}
          {CK_RIVER.map((k) => {
            const n = counts[k] || 0; if (!n) return null;
            const pct = Math.round(n / total * 100);
            return (
              <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: EMO_CAT[k].color, flexShrink: 0 }} />
                <div style={{ fontSize: 11, color: C.text, flex: "0 0 58px" }}>{EMO_CAT[k].label}</div>
                <div style={{ fontSize: 11, fontWeight: 500, color: C.accent, flex: "0 0 30px", textAlign: "right" }}>{pct}%</div>
                <div style={{ flex: 1, height: 5, background: C.border, borderRadius: 99, overflow: "hidden" }}>
                  <div style={{ width: `${pct}%`, height: "100%", background: EMO_CAT[k].color, opacity: 0.78, borderRadius: 99 }} />
                </div>
              </div>
            );
          })}
          <div style={{ fontSize: 9, color: C.soft, textAlign: "center", marginTop: 6 }}>{total} emotion{total !== 1 ? "s" : ""} logged</div>
          {crisisPct >= 20 && (
            <div style={{ marginTop: 10, background: "#f8e8e8", border: "1px solid #e0b0b0", borderRadius: 10, padding: "9px 12px", display: "flex", gap: 8 }}>
              <Ic n="warning" size={14} color={C.rose} />
              <div style={{ fontSize: 11, color: C.rose, lineHeight: 1.6 }}>{crisisPct}% crisis-level. You are seen. <a href="tel:8004673" style={{ color: C.rose, fontWeight: 700 }}>800-4673</a></div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      <Card style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 9, letterSpacing: ".12em", textTransform: "uppercase", color: C.warm, marginBottom: 4 }}>emotion river</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
          <button onClick={handlePrev} style={arrowStyle(false)}>&#8592;</button>
          <button onClick={handlePeriod} style={{ flex: 1, background: C.bg, border: `1px solid ${C.border}`, borderTop: `1px solid rgba(255,255,255,.85)`, borderRadius: 10, padding: "5px 8px", cursor: "pointer", textAlign: "center", boxShadow: `inset 0 1px 2px rgba(44,42,38,.04)` }}>
            <div style={{ fontFamily: "'Lora',serif", fontSize: 13, color: C.text, display: "block", lineHeight: 1.25 }}>{periodLabel}</div>
            <div style={{ fontSize: 8, color: C.warm, display: "block", marginTop: 1, fontStyle: "italic" }}>{periodSub}</div>
          </button>
          <button onClick={handleNext} style={arrowStyle(nextDisabled)} disabled={nextDisabled}>&#8594;</button>
        </div>
        {view === "week" ? <WeekView /> : <MonthView />}
      </Card>
      <DayModal />
    </>
  );
}

// ─── Emergency Contacts ────────────────────────────────────────────────────────
function EmergencyScreen({ contacts, onClose, onUpdate }) {
  const [list, setList] = useState(contacts || [...UAE_EMERGENCY]);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: "", relation: "", number: "", email: "" });

  const addContact = () => {
    if (!form.name || !form.number) return;
    setList((p) => [...p, { id: uid(), ...form, system: false }]);
    setForm({ name: "", relation: "", number: "", email: "" });
    setAdding(false);
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: C.bg, zIndex: 90, display: "flex", flexDirection: "column", maxWidth: 480, margin: "0 auto" }}>
      <style>{STYLES}</style>
      <div style={{ padding: "20px 20px 12px", borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={() => { onUpdate(list); onClose(); }} style={{ background: "none", border: "none", padding: 4 }}><Ic n="arrowL" size={20} color={C.muted} /></button>
        <div style={{ fontFamily: "'Lora',serif", fontSize: 16, fontWeight: 600, color: C.text }}>emergency support</div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 18px" }}>
        <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.65, marginBottom: 16 }}>Tap a contact to call them directly. Your personal contacts are only visible to you.</div>
        <div style={{ fontSize: 11, color: C.muted, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 8 }}>crisis hotlines</div>
        {list.filter((c) => c.system).map((c) => (
          <a key={c.id} href={`tel:${c.number}`} style={{ textDecoration: "none" }}>
            <div className="press" style={{ background: "#fdf0ef", border: "1px solid #f0d0ce", borderRadius: 14, padding: "13px 16px", marginBottom: 8, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.rose + "22", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Ic n="phone" size={17} color={C.rose} /></div>
              <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{c.name}</div><div style={{ fontSize: 12, color: C.rose, marginTop: 1 }}>{c.number}</div></div>
              <Ic n="arrowR" size={15} color={C.rose} />
            </div>
          </a>
        ))}
        <div style={{ fontSize: 11, color: C.muted, letterSpacing: 0.8, textTransform: "uppercase", marginTop: 18, marginBottom: 8 }}>my people</div>
        {list.filter((c) => !c.system).length === 0 && !adding && (
          <div style={{ textAlign: "center", padding: "16px 0", color: C.muted, fontSize: 13, lineHeight: 1.7 }}>Add the people you trust most here — one tap away when you need them.</div>
        )}
        {list.filter((c) => !c.system).map((c) => (
          <div key={c.id} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: "13px 15px", marginBottom: 8, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.accentLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Ic n="person" size={17} color={C.accent} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{c.name} {c.relation && <span style={{ fontSize: 11, color: C.muted, fontWeight: 400 }}>· {c.relation}</span>}</div>
              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                {c.number && <a href={`tel:${c.number}`} style={{ display: "flex", alignItems: "center", gap: 4, textDecoration: "none" }}><Ic n="phone" size={13} color={C.sage} /><span style={{ fontSize: 12, color: C.sage }}>{c.number}</span></a>}
                {c.email && <div style={{ display: "flex", alignItems: "center", gap: 4 }}><Ic n="mail" size={13} color={C.sky} /><span style={{ fontSize: 12, color: C.sky }}>{c.email}</span></div>}
              </div>
            </div>
            <button onClick={() => setList((p) => p.filter((x) => x.id !== c.id))} style={{ background: "none", border: "none", padding: 4 }}><Ic n="trash" size={14} color={C.soft} /></button>
          </div>
        ))}
        {adding ? (
          <div style={{ background: C.card, border: `1.5px solid ${C.accent}`, borderRadius: 14, padding: 16, marginBottom: 8 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 12 }}>add someone you trust</div>
            {[{ key: "name", label: "Name *", type: "text", placeholder: "e.g. Mum" }, { key: "relation", label: "Relationship", type: "text", placeholder: "e.g. Mother, Best friend" }, { key: "number", label: "Phone number *", type: "tel", placeholder: "+971 50 000 0000" }, { key: "email", label: "Email", type: "email", placeholder: "mum@email.com" }].map((f) => (
              <div key={f.key} style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>{f.label}</div>
                <input type={f.type} value={form[f.key]} onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder}
                  style={{ width: "100%", background: C.bg, border: `1.5px solid ${C.border}`, borderRadius: 10, padding: "10px 12px", fontSize: 14, color: C.text }} />
              </div>
            ))}
            <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
              <button onClick={addContact} style={{ flex: 1, padding: 11, borderRadius: 12, background: C.accent, border: "none", color: "#fff", fontSize: 13, fontWeight: 700 }}>save contact</button>
              <button onClick={() => setAdding(false)} style={{ padding: "11px 14px", borderRadius: 12, background: "none", border: `1px solid ${C.border}`, color: C.muted, fontSize: 13 }}>cancel</button>
            </div>
          </div>
        ) : (
          <button onClick={() => setAdding(true)} style={{ width: "100%", padding: "12px 16px", borderRadius: 14, background: C.card, border: `1.5px dashed ${C.soft}`, color: C.muted, fontSize: 13, display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: C.border, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Ic n="plus" size={14} color={C.muted} /></div>
            add a personal contact
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Notify Setup ──────────────────────────────────────────────────────────────
function NotifySetupModal({ user, onClose, onSave }) {
  const [contacts, setContacts] = useState(user.notifyContacts || []);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: "", whatsapp: "", email: "", instagram: "" });
  const [triggerCrisis, setTriggerCrisis] = useState(true);
  const [triggerWeekly, setTriggerWeekly] = useState(false);

  const addContact = () => {
    if (!form.name || (!form.whatsapp && !form.email)) return;
    setContacts((p) => [...p, { id: uid(), ...form }]);
    setForm({ name: "", whatsapp: "", email: "", instagram: "" });
    setAdding(false);
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(38,28,20,.55)", zIndex: 100, display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={onClose}>
      <div className="si" onClick={(e) => e.stopPropagation()} style={{ background: C.card, borderRadius: "24px 24px 0 0", padding: "20px 22px 44px", width: "100%", maxWidth: 480, maxHeight: "92dvh", overflowY: "auto" }}>
        <div style={{ width: 36, height: 4, background: C.border, borderRadius: 4, margin: "0 auto 18px" }} />
        <div style={{ fontFamily: "'Lora',serif", fontSize: 18, fontWeight: 600, color: C.text, marginBottom: 4 }}>notify my people</div>
        <div style={{ fontSize: 13, color: C.muted, marginBottom: 6, lineHeight: 1.65 }}>Choose who gets notified and when. They'll receive a message that says: <em style={{ color: C.text }}>"[Your name] wanted you to know they need some support today."</em></div>
        <div style={{ background: C.accentLight, borderRadius: 14, padding: 14, marginBottom: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.accent, marginBottom: 10, letterSpacing: 0.5, textTransform: "uppercase" }}>when to notify</div>
          {[
            { key: "crisis", label: "When I log a crisis emotion", sub: "Immediate — notifies within minutes", val: triggerCrisis, set: setTriggerCrisis },
            { key: "weekly", label: "Weekly emotion river summary", sub: "Every Sunday — they see my river chart", val: triggerWeekly, set: setTriggerWeekly },
          ].map((t) => (
            <div key={t.key} onClick={() => t.set((v) => !v)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: `1px solid ${C.border}`, cursor: "pointer" }}>
              <div style={{ width: 22, height: 22, borderRadius: 6, background: t.val ? C.accent : C.card, border: `2px solid ${t.val ? C.accent : C.soft}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all .15s" }}>
                {t.val && <Ic n="check" size={12} color="#fff" sw={2.5} />}
              </div>
              <div><div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{t.label}</div><div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{t.sub}</div></div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 11, color: C.muted, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 8 }}>who to notify</div>
        {contacts.map((c) => (
          <div key={c.id} style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 14, padding: "12px 14px", marginBottom: 8, display: "flex", alignItems: "flex-start", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: C.accentLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}><Ic n="person" size={15} color={C.accent} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 3 }}>{c.name}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                {c.whatsapp && <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: C.muted }}><Ic n="whatsapp" size={12} color="#25D366" />{c.whatsapp}</div>}
                {c.email && <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: C.muted }}><Ic n="mail" size={12} color={C.sky} />{c.email}</div>}
              </div>
            </div>
            <button onClick={() => setContacts((p) => p.filter((x) => x.id !== c.id))} style={{ background: "none", border: "none", padding: 4, marginTop: 2 }}><Ic n="trash" size={14} color={C.soft} /></button>
          </div>
        ))}
        {adding ? (
          <div style={{ background: C.card, border: `1.5px solid ${C.accent}`, borderRadius: 14, padding: 15, marginBottom: 8 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 12 }}>add someone to notify</div>
            {[{ key: "name", label: "Name *", type: "text", placeholder: "e.g. Mum" }, { key: "whatsapp", label: "WhatsApp number", type: "tel", placeholder: "+971 50 000 0000" }, { key: "email", label: "Email address", type: "email", placeholder: "mum@email.com" }, { key: "instagram", label: "Instagram username", type: "text", placeholder: "@username" }].map((f) => (
              <div key={f.key} style={{ marginBottom: 9 }}>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 3 }}>{f.label}</div>
                <input type={f.type} value={form[f.key]} onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder}
                  style={{ width: "100%", background: C.bg, border: `1.5px solid ${C.border}`, borderRadius: 10, padding: "9px 12px", fontSize: 13, color: C.text }} />
              </div>
            ))}
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={addContact} style={{ flex: 1, padding: 10, borderRadius: 12, background: C.accent, border: "none", color: "#fff", fontSize: 13, fontWeight: 700 }}>add</button>
              <button onClick={() => setAdding(false)} style={{ padding: "10px 14px", borderRadius: 12, background: "none", border: `1px solid ${C.border}`, color: C.muted, fontSize: 13 }}>cancel</button>
            </div>
          </div>
        ) : (
          <button onClick={() => setAdding(true)} style={{ width: "100%", padding: "12px 14px", borderRadius: 14, background: C.card, border: `1.5px dashed ${C.soft}`, color: C.muted, fontSize: 13, display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: C.border, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Ic n="plus" size={14} color={C.muted} /></div>
            add someone to notify
          </button>
        )}
        <button onClick={() => onSave({ ...user, notifyContacts: contacts, notifyTriggerCrisis: triggerCrisis, notifyTriggerWeekly: triggerWeekly })}
          style={{ width: "100%", marginTop: 14, padding: 14, borderRadius: 14, background: C.accent, border: "none", color: "#fff", fontSize: 15, fontWeight: 700 }}>save settings</button>
      </div>
    </div>
  );
}

// ─── Healed Screen ─────────────────────────────────────────────────────────────
function HealedScreen({ user, logs, onCancel }) {
  const [stage, setStage] = useState("confirm");
  const totalDays = logs.length ? Math.ceil((new Date() - new Date(logs[logs.length - 1].time)) / (1000 * 60 * 60 * 24)) : 0;
  const handleHealed = () => { setStage("sending"); setTimeout(() => setStage("done"), 2500); };

  if (stage === "confirm") return (
    <div style={{ position: "fixed", inset: 0, background: C.bg, zIndex: 95, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 28, maxWidth: 480, margin: "0 auto" }}>
      <style>{STYLES}</style>
      <div className="fu" style={{ width: "100%", textAlign: "center" }}>
        <div style={{ width: 70, height: 70, borderRadius: "50%", background: "radial-gradient(circle at 38% 38%,#eeddc8,#c4a070)", margin: "0 auto 18px", boxShadow: "0 8px 32px rgba(160,120,70,.25)", display: "flex", alignItems: "center", justifyContent: "center" }}><Ic n="sunrise" size={32} color="#8B6540" /></div>
        <div style={{ fontFamily: "'Lora',serif", fontSize: 24, fontWeight: 600, color: C.text, marginBottom: 8 }}>i'm healed.<br />see you.</div>
        <div style={{ fontSize: 14, color: C.muted, lineHeight: 1.8, marginBottom: 10 }}>We are so proud of you.</div>
        <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.8, marginBottom: 24 }}>We'll send a full journey report to <strong style={{ color: C.text }}>{user.email}</strong>. Your data will be held for <strong style={{ color: C.text }}>30 days</strong>, then permanently erased.</div>
        <div style={{ background: C.sageLight, border: `1px solid ${C.sage}44`, borderRadius: 16, padding: 16, marginBottom: 24, textAlign: "left" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.sage, marginBottom: 6 }}>your journey</div>
          <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.7 }}>{totalDays} day{totalDays !== 1 ? "s" : ""} with the app · {logs.length} emotion log{logs.length !== 1 ? "s" : ""} · {logs.flatMap((l) => l.wins || []).length} wins recorded</div>
        </div>
        <button onClick={handleHealed} style={{ width: "100%", padding: 15, borderRadius: 16, background: C.sage, border: "none", color: "#fff", fontSize: 16, fontWeight: 700, marginBottom: 12 }}>send report & close</button>
        <button onClick={onCancel} style={{ background: "none", border: "none", color: C.muted, fontSize: 14 }}>not yet, take me back</button>
      </div>
    </div>
  );
  if (stage === "sending") return (
    <div style={{ position: "fixed", inset: 0, background: C.bg, zIndex: 95, display: "flex", alignItems: "center", justifyContent: "center", maxWidth: 480, margin: "0 auto" }}>
      <style>{STYLES}</style>
      <div style={{ textAlign: "center" }}>
        <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 18 }}>{[0, 1, 2].map((i) => <div key={i} className="pd" style={{ width: 8, height: 8, borderRadius: "50%", background: C.sage, animationDelay: `${i * 0.2}s` }} />)}</div>
        <div style={{ fontFamily: "'Lora',serif", fontSize: 18, color: C.text }}>sending your journey…</div>
        <div style={{ fontSize: 13, color: C.muted, marginTop: 6 }}>preparing your report for {user.email}</div>
      </div>
    </div>
  );
  return (
    <div style={{ position: "fixed", inset: 0, background: C.bg, zIndex: 95, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32, maxWidth: 480, margin: "0 auto" }}>
      <style>{STYLES}</style>
      <div className="fu" style={{ textAlign: "center" }}>
        <div style={{ width: 70, height: 70, borderRadius: "50%", background: C.sageLight, margin: "0 auto 18px", display: "flex", alignItems: "center", justifyContent: "center" }}><Ic n="mail" size={30} color={C.sage} /></div>
        <div style={{ fontFamily: "'Lora',serif", fontSize: 24, fontWeight: 600, color: C.text, marginBottom: 10 }}>we'll see you.</div>
        <div style={{ fontSize: 14, color: C.muted, lineHeight: 1.85, marginBottom: 24 }}>We are so happy to know you are finally healed.<br />Your report has been sent to <strong style={{ color: C.text }}>{user.email}</strong>.<br />Your data will be erased in 30 days.</div>
        <div style={{ background: C.warmLight, border: `1px solid #edd8be`, borderRadius: 16, padding: 16, marginBottom: 20 }}>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: C.text, lineHeight: 1.8 }}>If life gets hard again, we'll be here. Download HI, SEE YOU — sign in — and we'll welcome you back with open arms, no questions asked.</div>
        </div>
      </div>
    </div>
  );
}

// ─── Feel Screen ───────────────────────────────────────────────────────────────
function FeelScreen({ emotions, onSave, onClose, onAddEmotion, isPremium }) {
  const [sel, setSel] = useState(null); const [intensity, setIntensity] = useState(5);
  const [note, setNote] = useState(""); const [photo, setPhoto] = useState(null);
  const [step, setStep] = useState("pick");
  const [adding, setAdding] = useState(false); const [newLabel, setNewLabel] = useState(""); const [newCat, setNewCat] = useState("neutral");

  const handlePhoto = (e) => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = (ev) => setPhoto(ev.target.result); r.readAsDataURL(f); };
  const submitNew = () => { if (!newLabel.trim()) return; const e = { label: newLabel.trim(), icon: "confused", cat: newCat, custom: true }; onAddEmotion(e); setSel(e); setNewLabel(""); setAdding(false); };
  const next = () => {
    if (step === "pick" && sel) { sel.cat === "crisis" ? setStep("crisis") : setStep("intensity"); }
    else if (step === "intensity") setStep("note");
    else if (step === "note") { onSave({ emotion: sel, intensity, note, photo }); onClose(); }
  };
  const stepIdx = { pick: 0, intensity: 1, note: 2 }[step] ?? 0;

  return (
    <div style={{ position: "fixed", inset: 0, background: C.bg, zIndex: 90, display: "flex", flexDirection: "column", maxWidth: 480, margin: "0 auto" }}>
      <style>{STYLES}</style>
      <div style={{ padding: "20px 20px 0", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={step === "pick" ? onClose : () => setStep((s) => s === "note" ? "intensity" : s === "intensity" ? "pick" : "pick")} style={{ background: "none", border: "none", padding: 4 }}><Ic n="arrowL" size={20} color={C.muted} /></button>
        <div style={{ display: "flex", gap: 6, flex: 1 }}>{["pick", "intensity", "note"].map((s, i) => <div key={s} style={{ flex: 1, height: 3, borderRadius: 4, background: stepIdx >= i ? C.accent : C.border, transition: "background .3s" }} />)}</div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "22px 22px" }}>
        {step === "pick" && <div className="sr">
          <div style={{ fontFamily: "'Lora',serif", fontSize: 22, fontWeight: 600, color: C.text, marginBottom: 4 }}>how are you feeling<br />right now?</div>
          <div style={{ fontSize: 13, color: C.muted, marginBottom: 14 }}>choose the one that fits best.</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
            {["positive", "negative", "neutral", "crisis"].map((cat) => (
              <div key={cat} style={{ display: "flex", alignItems: "center", gap: 4, padding: "3px 9px", borderRadius: 20, background: eb(cat), border: `1px solid ${ec(cat)}33` }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: ec(cat) }} />
                <span style={{ fontSize: 10, color: ec(cat), fontWeight: 600 }}>{EMO_CAT[cat].label}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 14 }}>
            {emotions.map((e) => { const active = sel?.label === e.label; return (
              <button key={e.label} onClick={() => setSel(active ? null : e)} className="chip" style={{ background: active ? eb(e.cat) : C.card, border: `2px solid ${active ? ec(e.cat) : e.custom ? C.soft : C.border}`, borderRadius: 22, padding: "8px 14px", fontSize: 13, color: active ? ec(e.cat) : C.muted, fontWeight: active ? 700 : 400, display: "flex", alignItems: "center", gap: 6, boxShadow: active ? `0 2px 12px ${ec(e.cat)}30` : "none", transition: "all .14s" }}>
                <Ic n={e.icon} size={14} color={active ? ec(e.cat) : C.soft} sw={active ? 2 : 1.5} />
                {e.label}{e.custom && <span style={{ fontSize: 9, color: C.soft }}>✦</span>}
              </button>
            ); })}
            {!adding ? <button onClick={() => setAdding(true)} className="chip" style={{ background: C.card, border: `1.5px dashed ${C.soft}`, borderRadius: 22, padding: "8px 14px", fontSize: 13, color: C.soft, display: "flex", alignItems: "center", gap: 6 }}><Ic n="plus" size={14} color={C.soft} />something else</button>
              : (
                <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
                  <input autoFocus value={newLabel} onChange={(e) => setNewLabel(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submitNew()} placeholder="name this feeling…" style={{ width: "100%", background: C.card, border: `1.5px solid ${C.accent}`, borderRadius: 12, padding: "10px 14px", fontSize: 14, color: C.text }} />
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {["positive", "negative", "neutral", "crisis"].map((cat) => <button key={cat} onClick={() => setNewCat(cat)} style={{ padding: "5px 11px", borderRadius: 20, background: newCat === cat ? eb(cat) : C.card, border: `1.5px solid ${newCat === cat ? ec(cat) : C.border}`, fontSize: 11, color: newCat === cat ? ec(cat) : C.muted, fontWeight: newCat === cat ? 600 : 400 }}>{EMO_CAT[cat].label}</button>)}
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={submitNew} style={{ background: C.accent, border: "none", borderRadius: 12, padding: "10px 16px", color: "#fff", fontSize: 14, fontWeight: 600 }}>add</button>
                    <button onClick={() => setAdding(false)} style={{ background: "none", border: `1px solid ${C.border}`, borderRadius: 12, padding: "10px 12px", color: C.muted }}>✕</button>
                  </div>
                </div>
              )}
          </div>
        </div>}

        {step === "crisis" && <div className="sr" style={{ textAlign: "center", paddingTop: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#f0e8e8", margin: "0 auto 14px", display: "flex", alignItems: "center", justifyContent: "center" }}><Ic n="crisis2" size={26} color={C.rose} /></div>
          <div style={{ fontFamily: "'Lora',serif", fontSize: 20, fontWeight: 600, color: C.text, marginBottom: 8 }}>I see you.</div>
          <div style={{ fontSize: 14, color: C.muted, lineHeight: 1.8, marginBottom: 20 }}>Thank you for trusting me with this.<br />You are not alone. Please reach out right now.</div>
          {UAE_EMERGENCY.filter((h) => h.system).map((h) => (
            <a key={h.id} href={`tel:${h.number}`} style={{ textDecoration: "none" }}>
              <div className="press" style={{ background: "#fdf0ef", border: "1px solid #f0d0ce", borderRadius: 14, padding: "13px 16px", marginBottom: 8, display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 34, height: 34, borderRadius: "50%", background: C.rose + "22", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Ic n="phone" size={17} color={C.rose} /></div>
                <div style={{ flex: 1, textAlign: "left" }}><div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{h.name}</div><div style={{ fontSize: 12, color: C.rose, marginTop: 1 }}>{h.number}</div></div>
                <Ic n="arrowR" size={15} color={C.rose} />
              </div>
            </a>
          ))}
          <button onClick={() => setStep("intensity")} style={{ marginTop: 10, background: "none", border: `1px solid ${C.border}`, borderRadius: 12, padding: "11px 22px", fontSize: 13, color: C.muted }}>I'm safe — continue</button>
        </div>}

        {step === "intensity" && sel && <div className="sr">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <div style={{ width: 50, height: 50, borderRadius: "50%", background: eb(sel.cat), display: "flex", alignItems: "center", justifyContent: "center" }}><Ic n={sel.icon} size={24} color={ec(sel.cat)} /></div>
            <div><div style={{ fontFamily: "'Lora',serif", fontSize: 20, fontWeight: 600, color: C.text }}>{sel.label}</div><div style={{ fontSize: 13, color: C.muted, marginTop: 2 }}>how intense is it?</div></div>
          </div>
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <div style={{ fontFamily: "'Lora',serif", fontSize: 72, fontWeight: 600, color: ec(sel.cat), lineHeight: 1 }}>{intensity}</div>
            <div style={{ fontSize: 13, color: C.muted, marginTop: 3 }}>out of 10</div>
          </div>
          <input type="range" min={1} max={10} value={intensity} onChange={(e) => setIntensity(+e.target.value)} style={{ width: "100%", accentColor: ec(sel.cat) }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: C.soft, marginTop: 5 }}><span>barely there</span><span>all-consuming</span></div>
          <div style={{ marginTop: 18, display: "flex", gap: 3 }}>{Array.from({ length: 10 }, (_, i) => <div key={i} style={{ flex: 1, height: 5, borderRadius: 4, background: i < intensity ? ec(sel.cat) : C.border, opacity: i < intensity ? 0.3 + (i / 10) * 0.7 : 0.3, transition: "background .2s" }} />)}</div>
        </div>}

        {step === "note" && <div className="sr">
          <div style={{ fontFamily: "'Lora',serif", fontSize: 22, fontWeight: 600, color: C.text, marginBottom: 4 }}>say something<br />about this feeling.</div>
          <div style={{ fontSize: 13, color: C.muted, marginBottom: 18 }}>optional — just for you.</div>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="what's going on underneath this feeling…" rows={5} autoFocus
            style={{ width: "100%", background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 16, padding: 16, fontSize: 15, color: C.text, lineHeight: 1.7, fontFamily: "'DM Sans',sans-serif", marginBottom: 16 }} />
          {isPremium && (photo ? (
            <div style={{ position: "relative", marginBottom: 4 }}><img src={photo} style={{ width: "100%", borderRadius: 14, objectFit: "cover", maxHeight: 180 }} alt="diary" /><button onClick={() => setPhoto(null)} style={{ position: "absolute", top: 8, right: 8, background: "rgba(0,0,0,.55)", border: "none", borderRadius: 8, padding: "4px 10px", color: "#fff", fontSize: 12, fontWeight: 600 }}>remove</button></div>
          ) : (
            <label style={{ display: "flex", alignItems: "center", gap: 12, border: `1.5px dashed ${C.soft}`, borderRadius: 14, padding: "13px 16px", cursor: "pointer", background: C.card, marginBottom: 4 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.accentLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Ic n="camera" size={17} color={C.accent} /></div>
              <div><div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>add a photo to this entry</div><div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>capture this moment in your diary</div></div>
              <input type="file" accept="image/*" onChange={handlePhoto} style={{ display: "none" }} />
            </label>
          ))}
          <div style={{ fontSize: 12, color: C.soft, marginTop: 8, textAlign: "right" }}>{note.length > 0 ? `${note.length} chars` : "you can skip this"}</div>
        </div>}
      </div>
      {step !== "crisis" && <div style={{ padding: "14px 22px", borderTop: `1px solid ${C.border}`, background: C.bg }}>
        <button onClick={next} disabled={step === "pick" && !sel}
          style={{ width: "100%", padding: 15, borderRadius: 16, background: (step === "pick" && !sel) ? C.border : sel ? ec(sel.cat) : C.accent, border: "none", color: (step === "pick" && !sel) ? C.muted : "#fff", fontSize: 16, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "background .2s" }}>
          {step === "note" ? "save entry" : "continue"}{step !== "note" && <Ic n="arrowR" size={16} color={(step === "pick" && !sel) ? C.muted : "#fff"} />}
        </button>
      </div>}
    </div>
  );
}

// ─── Wins Screen ───────────────────────────────────────────────────────────────
function WinsScreen({ wins, onSave, onClose, onAddWin, isPremium }) {
  const [sel, setSel] = useState([]); const [adding, setAdding] = useState(false);
  const [newLabel, setNewLabel] = useState(""); const [photo, setPhoto] = useState(null);
  const toggle = (w) => setSel((p) => p.includes(w) ? p.filter((x) => x !== w) : [...p, w]);
  const submitNew = () => { if (!newLabel.trim()) return; const w = { text: newLabel.trim(), icon: "trophy", custom: true }; onAddWin(w); toggle(w.text); setNewLabel(""); setAdding(false); };
  const handlePhoto = (e) => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = (ev) => setPhoto(ev.target.result); r.readAsDataURL(f); };

  return (
    <div style={{ position: "fixed", inset: 0, background: C.bg, zIndex: 90, display: "flex", flexDirection: "column", maxWidth: 480, margin: "0 auto" }}>
      <style>{STYLES}</style>
      <div style={{ padding: "20px 20px 0", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onClose} style={{ background: "none", border: "none", padding: 4 }}><Ic n="arrowL" size={20} color={C.muted} /></button>
        <div style={{ fontFamily: "'Lora',serif", fontSize: 16, fontWeight: 600, color: C.text }}>today's wins</div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "22px 22px" }}>
        <div className="sr">
          <div style={{ fontFamily: "'Lora',serif", fontSize: 22, fontWeight: 600, color: C.text, marginBottom: 4 }}>any wins today?</div>
          <div style={{ fontSize: 13, color: C.muted, marginBottom: 20, lineHeight: 1.65 }}>despite everything, you showed up today.</div>
          {isPremium && (photo ? (
            <div style={{ position: "relative", marginBottom: 16 }}><img src={photo} style={{ width: "100%", borderRadius: 14, objectFit: "cover", maxHeight: 180 }} alt="diary" /><button onClick={() => setPhoto(null)} style={{ position: "absolute", top: 8, right: 8, background: "rgba(0,0,0,.55)", border: "none", borderRadius: 8, padding: "4px 10px", color: "#fff", fontSize: 12, fontWeight: 600 }}>remove</button></div>
          ) : (
            <label style={{ display: "flex", alignItems: "center", gap: 12, border: `1.5px dashed ${C.soft}`, borderRadius: 14, padding: "13px 16px", cursor: "pointer", background: C.card, marginBottom: 16 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.accentLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Ic n="camera" size={17} color={C.accent} /></div>
              <div><div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>add a photo to this entry</div><div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>capture this moment in your diary</div></div>
              <input type="file" accept="image/*" onChange={handlePhoto} style={{ display: "none" }} />
            </label>
          ))}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {wins.map((w) => { const active = sel.includes(w.text); return (
              <button key={w.text} onClick={() => toggle(w.text)} className="chip press" style={{ background: active ? C.sageLight : C.card, border: `1.5px solid ${active ? C.sage : w.custom ? C.soft : C.border}`, borderRadius: 14, padding: "12px 15px", textAlign: "left", display: "flex", alignItems: "center", gap: 12, boxShadow: active ? `0 2px 10px ${C.sage}28` : "none", transition: "all .15s" }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: active ? C.sage : C.border, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "background .15s" }}><Ic n={w.icon || "trophy"} size={15} color={active ? "#fff" : C.muted} /></div>
                <div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: active ? 600 : 400, color: active ? C.sage : C.text }}>{w.text}</div>{w.custom && <div style={{ fontSize: 10, color: C.soft, marginTop: 1 }}>added by you ✦</div>}</div>
                {active && <Ic n="check" size={15} color={C.sage} sw={2} />}
              </button>
            ); })}
            {!adding ? <button onClick={() => setAdding(true)} className="chip" style={{ background: C.card, border: `1.5px dashed ${C.soft}`, borderRadius: 14, padding: "12px 15px", display: "flex", alignItems: "center", gap: 12, color: C.soft }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: C.border, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Ic n="plus" size={15} color={C.soft} /></div>
              add your own win
            </button> : (
              <div style={{ display: "flex", gap: 8 }}>
                <input autoFocus value={newLabel} onChange={(e) => setNewLabel(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submitNew()} placeholder="e.g. replied to a message…" style={{ flex: 1, background: C.card, border: `1.5px solid ${C.sage}`, borderRadius: 12, padding: "11px 14px", fontSize: 14, color: C.text }} />
                <button onClick={submitNew} style={{ background: C.sage, border: "none", borderRadius: 12, padding: "11px 16px", color: "#fff", fontSize: 14, fontWeight: 600 }}>add</button>
                <button onClick={() => setAdding(false)} style={{ background: "none", border: `1px solid ${C.border}`, borderRadius: 12, padding: "11px 12px", color: C.muted }}>✕</button>
              </div>
            )}
          </div>
        </div>
      </div>
      <div style={{ padding: "14px 22px", borderTop: `1px solid ${C.border}`, background: C.bg }}>
        {sel.length > 0 && <div style={{ fontSize: 12, color: C.sage, marginBottom: 8, textAlign: "center", fontWeight: 600 }}>{sel.length} win{sel.length !== 1 ? "s" : ""} ✦</div>}
        <button onClick={() => onSave(sel, photo)} style={{ width: "100%", padding: 15, borderRadius: 16, background: sel.length > 0 ? C.sage : C.accent, border: "none", color: "#fff", fontSize: 16, fontWeight: 600 }}>
          {sel.length > 0 ? `save ${sel.length} win${sel.length !== 1 ? "s" : ""}` : "skip for now"}
        </button>
      </div>
    </div>
  );
}

// ─── Breather Screen ───────────────────────────────────────────────────────────
function BreatherScreen({ onBack, emergencyContacts }) {
  const [step, setStep] = useState(0); const [tick, setTick] = useState(0); const [running, setRunning] = useState(false);
  const ref = useRef(null); const cur = BREATHER_STEPS[step];
  useEffect(() => {
    if (!running) return;
    setTick(cur.secs);
    ref.current = setInterval(() => setTick((t) => {
      if (t <= 1) { setStep((s) => (s + 1) % BREATHER_STEPS.length); return 0; }
      return t - 1;
    }), 1000);
    return () => clearInterval(ref.current);
  }, [running, step]);
  const circ = 2 * Math.PI * 54; const prog = running ? (cur.secs - tick) / cur.secs : 0;

  return (
    <div style={{ minHeight: "100dvh", background: C.bg, display: "flex", flexDirection: "column", maxWidth: 480, margin: "0 auto" }}>
      <style>{STYLES}</style>
      <div style={{ padding: "20px 20px 0", display: "flex", alignItems: "center", gap: 10 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", padding: 4 }}><Ic n="arrowL" size={20} color={C.muted} /></button>
        <div style={{ fontFamily: "'Lora',serif", fontSize: 18, fontWeight: 600, color: C.text }}>breathe</div>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 28 }}>
        <div style={{ fontSize: 13, color: C.muted, marginBottom: 10 }}>{running ? "follow the ring" : "you're safe here. take your time."}</div>
        <div style={{ position: "relative", width: 160, height: 160, marginBottom: 26 }}>
          {running && <div className="rr" style={{ position: "absolute", inset: -20, borderRadius: "50%", border: `2px solid ${cur.color}`, opacity: 0.35 }} />}
          <svg width="160" height="160" style={{ transform: "rotate(-90deg)" }}>
            <circle cx="80" cy="80" r="54" fill="none" stroke={C.border} strokeWidth="5" />
            <circle cx="80" cy="80" r="54" fill="none" stroke={cur.color} strokeWidth="5" strokeDasharray={circ} strokeDashoffset={circ * (1 - prog)} strokeLinecap="round" style={{ transition: "stroke-dashoffset .9s linear,stroke .4s" }} />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontSize: 12, color: C.muted }}>{cur.phase}</div>
            {running && <div style={{ fontSize: 36, fontWeight: 700, color: C.text, fontFamily: "'Lora',serif", lineHeight: 1.1 }}>{tick}</div>}
          </div>
        </div>
        <div style={{ fontFamily: "'Lora',serif", fontSize: 15, fontStyle: "italic", color: C.muted, marginBottom: 28, textAlign: "center" }}>{cur.hint}</div>
        <button onClick={() => setRunning((r) => !r)} style={{ padding: "13px 40px", borderRadius: 50, background: running ? C.border : C.accent, border: "none", color: running ? C.text : "#fff", fontSize: 15, fontWeight: 600 }}>{running ? "pause" : "begin"}</button>
        <div style={{ marginTop: 32, width: "100%" }}>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 10, textAlign: "center" }}>need immediate support?</div>
          {(emergencyContacts || UAE_EMERGENCY).map((c) => (
            <a key={c.id} href={`tel:${c.number}`} style={{ textDecoration: "none" }}>
              <div className="press" style={{ background: c.system ? "#fdf0ef" : C.card, border: `1px solid ${c.system ? "#f0d0ce" : C.border}`, borderRadius: 12, padding: "12px 15px", marginBottom: 7, display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: (c.system ? C.rose : C.accent) + "22", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Ic n="phone" size={15} color={c.system ? C.rose : C.accent} /></div>
                <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{c.name}</div>{c.relation && <div style={{ fontSize: 11, color: C.muted, marginTop: 1 }}>{c.relation}</div>}<div style={{ fontSize: 12, color: c.system ? C.rose : C.accent, marginTop: 1 }}>{c.number}</div></div>
                <Ic n="arrowR" size={14} color={c.system ? C.rose : C.muted} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Reflect Screen ────────────────────────────────────────────────────────────
function ReflectScreen({ logs, onClose, onFeel }) {
  const [messages, setMessages] = useState([]); const [input, setInput] = useState(""); const [loading, setLoading] = useState(false); const [started, setStarted] = useState(false);
  const bottomRef = useRef(null); const taRef = useRef(null);
  const todayLogs = logs.filter((l) => new Date(l.time).toDateString() === new Date().toDateString()).sort((a, b) => new Date(a.time) - new Date(b.time));
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  const start = async () => {
    setStarted(true); setLoading(true);
    const summary = todayLogs.length ? todayLogs.map((l) => `${timeStr(new Date(l.time))}: ${l.emotion.label} (${l.intensity}/10)${l.note ? ` — "${l.note}"` : ""}${l.wins?.length ? `. Wins: ${l.wins.join(", ")}` : ""}`).join("\n") : "No emotions logged today yet.";
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 500, system: `You are the user's own inner voice — warm, honest, their most loving self. Validate how they've felt today in 2-3 sentences. Then ask one gentle open question to invite them to open up. Warm. Short. Grounded. No lists. If crisis emotions appear, ask if they're safe first.`, messages: [{ role: "user", content: `Today's log:\n\n${summary}\n\nStart our reflection.` }] }) });
      const d = await res.json(); setMessages([{ role: "assistant", content: d.content?.map((b) => b.text || "").join("") || "I'm here with you." }]);
    } catch { setMessages([{ role: "assistant", content: "I'm here with you." }]); }
    setLoading(false);
  };

  const send = async () => {
    const text = input.trim(); if (!text || loading) return;
    const nm = [...messages, { role: "user", content: text }]; setMessages(nm); setInput(""); if (taRef.current) taRef.current.style.height = "auto"; setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 400, system: `You are the user's wisest inner voice. Continue gently. Validate. Help them see the logic underneath. One follow-up if right, or just hold space. 2-3 short paragraphs. Never fix — always understand.`, messages: nm.map((m) => ({ role: m.role, content: m.content })) }) });
      const d = await res.json(); setMessages((p) => [...p, { role: "assistant", content: d.content?.map((b) => b.text || "").join("") || "I hear you." }]);
    } catch { setMessages((p) => [...p, { role: "assistant", content: "I hear you." }]); }
    setLoading(false);
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: C.bg, zIndex: 90, display: "flex", flexDirection: "column", maxWidth: 480, margin: "0 auto" }}>
      <style>{STYLES}</style>
      <div style={{ padding: "20px 20px 12px", borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 12, background: C.bg }}>
        <button onClick={onClose} style={{ background: "none", border: "none", padding: 4 }}><Ic n="arrowL" size={20} color={C.muted} /></button>
        <div style={{ fontFamily: "'Lora',serif", fontSize: 16, fontWeight: 600, color: C.text }}>let's reflect</div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "14px 18px" }}>
        {todayLogs.length > 0 && <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: C.muted, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 8 }}>today's journey</div>
          <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 4 }}>
            {todayLogs.map((log) => (
              <div key={log.id} style={{ flexShrink: 0, background: eb(log.emotion.cat), border: `1px solid ${ec(log.emotion.cat)}33`, borderRadius: 12, padding: "8px 11px", minWidth: 80, textAlign: "center" }}>
                <Ic n={log.emotion.icon} size={17} color={ec(log.emotion.cat)} />
                <div style={{ fontSize: 10, fontWeight: 600, color: ec(log.emotion.cat), marginTop: 3 }}>{log.emotion.label}</div>
                <div style={{ fontSize: 9, color: C.muted, marginTop: 1 }}>{timeStr(new Date(log.time))}</div>
              </div>
            ))}
          </div>
        </div>}
        {!started ? (
          <div className="fu" style={{ textAlign: "center", paddingTop: "4vh" }}>
            <div style={{ width: 52, height: 52, borderRadius: "50%", background: "radial-gradient(circle at 38% 38%,#eeddc8,#c4a070)", margin: "0 auto 14px", boxShadow: "0 4px 18px rgba(160,120,70,.2)" }} />
            <div style={{ fontFamily: "'Lora',serif", fontSize: 18, fontWeight: 600, color: C.text, marginBottom: 6 }}>ready to reflect?</div>
            <div style={{ fontSize: 13, color: C.muted, marginBottom: 20, lineHeight: 1.7 }}>{todayLogs.length ? `You've logged ${todayLogs.length} emotion${todayLogs.length !== 1 ? "s" : ""} today.` : "No logs yet — but we can still talk."}</div>
            <button onClick={start} style={{ background: C.accent, border: "none", borderRadius: 14, padding: "13px 32px", color: "#fff", fontSize: 15, fontWeight: 600 }}>begin reflection</button>
            {todayLogs.length === 0 && <button onClick={onClose} style={{ display: "block", margin: "10px auto 0", background: "none", border: `1px solid ${C.border}`, borderRadius: 14, padding: "11px 22px", color: C.muted, fontSize: 13 }}>maybe later</button>}
          </div>
        ) : (
          <div>
            {messages.map((m, i) => (
              <div key={i} className="msg-in" style={{ marginBottom: 14, display: "flex", gap: 10, alignItems: "flex-start", flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
                {m.role === "assistant" && <div style={{ width: 28, height: 28, borderRadius: "50%", flexShrink: 0, background: "radial-gradient(circle at 38% 38%,#eeddc8,#c4a070)", marginTop: 2 }} />}
                <div style={{ maxWidth: "84%", background: m.role === "user" ? C.text : C.card, border: m.role === "user" ? "none" : `1px solid ${C.border}`, borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px", padding: "11px 14px" }}>
                  {m.content.split("\n\n").map((para, j) => <p key={j} style={{ fontFamily: "'Lora',serif", fontSize: 14, lineHeight: 1.8, color: m.role === "user" ? "#f5f0e8" : "#3a2e24", marginBottom: j < m.content.split("\n\n").length - 1 ? 10 : 0 }}>{para}</p>)}
                </div>
              </div>
            ))}
            {loading && <div style={{ display: "flex", gap: 10, marginBottom: 14 }}><div style={{ width: 28, height: 28, borderRadius: "50%", flexShrink: 0, background: "radial-gradient(circle at 38% 38%,#eeddc8,#c4a070)" }} /><div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: "18px 18px 18px 4px", padding: "13px 16px", display: "flex", gap: 5 }}>{[0, 1, 2].map((i) => <div key={i} className="pd" style={{ width: 6, height: 6, borderRadius: "50%", background: C.muted, animationDelay: `${i * 0.2}s` }} />)}</div></div>}
            <div ref={bottomRef} style={{ height: 8 }} />
          </div>
        )}
      </div>
      {started && <div style={{ padding: "10px 16px", borderTop: `1px solid ${C.border}`, background: C.bg }}>
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 18, padding: "9px 14px", display: "flex", alignItems: "flex-end", gap: 10 }}>
          <textarea ref={taRef} value={input} placeholder="share what's on your mind…" onChange={(e) => { setInput(e.target.value); const el = taRef.current; if (el) { el.style.height = "auto"; el.style.height = Math.min(el.scrollHeight, 110) + "px"; } }}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} rows={1}
            style={{ flex: 1, background: "transparent", fontSize: 14, color: C.text, lineHeight: 1.6, minHeight: 24, maxHeight: 110, overflowY: "auto" }} />
          <button onClick={send} disabled={!input.trim() || loading} style={{ width: 32, height: 32, borderRadius: "50%", background: input.trim() && !loading ? C.accent : C.border, border: "none", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "background .2s" }}><Ic n="send" size={13} color={input.trim() && !loading ? "#fff" : C.muted} /></button>
        </div>
      </div>}
    </div>
  );
}

// ─── Entry Detail ──────────────────────────────────────────────────────────────
function EntryDetail({ log, wins, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(38,28,20,.6)", zIndex: 95, display: "flex", alignItems: "flex-end", justifyContent: "center" }} className="fo" onClick={onClose}>
      <div className="si" onClick={(e) => e.stopPropagation()} style={{ background: C.card, borderRadius: "24px 24px 0 0", padding: "20px 22px 48px", width: "100%", maxWidth: 480, maxHeight: "88dvh", overflowY: "auto" }}>
        <div style={{ width: 36, height: 4, background: C.border, borderRadius: 4, margin: "0 auto 20px" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
          <div style={{ width: 54, height: 54, borderRadius: "50%", background: eb(log.emotion.cat), display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Ic n={log.emotion.icon} size={26} color={ec(log.emotion.cat)} /></div>
          <div>
            <div style={{ fontFamily: "'Lora',serif", fontSize: 20, fontWeight: 600, color: C.text }}>{log.emotion.label}</div>
            <div style={{ display: "flex", gap: 8, marginTop: 4, alignItems: "center" }}>
              <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 10, background: eb(log.emotion.cat), color: ec(log.emotion.cat), fontWeight: 600 }}>{EMO_CAT[log.emotion.cat]?.label}</span>
              <span style={{ fontSize: 12, color: C.muted }}>intensity {log.intensity}/10</span>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 3, marginBottom: 12 }}>{Array.from({ length: 10 }, (_, i) => <div key={i} style={{ flex: 1, height: 4, borderRadius: 4, background: i < log.intensity ? ec(log.emotion.cat) : C.border, opacity: i < log.intensity ? 0.3 + (i / 10) * 0.7 : 0.3 }} />)}</div>
        <div style={{ fontSize: 12, color: C.muted, marginBottom: 14 }}>{dateLabel(log.time)} · {timeStr(new Date(log.time))}</div>
        {log.photo && <img src={log.photo} style={{ width: "100%", borderRadius: 14, objectFit: "cover", maxHeight: 220, marginBottom: 14 }} alt="diary" />}
        {log.note && <div style={{ background: C.bg, borderRadius: 14, padding: 15, marginBottom: 14 }}><div style={{ fontFamily: "'Lora',serif", fontSize: 15, lineHeight: 1.85, color: "#5a4030" }}>"{log.note}"</div></div>}
        {log.wins?.length > 0 && <div>
          <div style={{ fontSize: 11, color: C.muted, marginBottom: 7, fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase" }}>wins that day</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
            {log.wins.map((w) => { const win = wins.find((x) => x.text === w) || { icon: "trophy" }; return <div key={w} style={{ background: C.sageLight, border: `1px solid ${C.sage}44`, borderRadius: 20, padding: "5px 11px", fontSize: 12, color: C.sage, fontWeight: 600, display: "flex", alignItems: "center", gap: 5 }}><Ic n={win.icon || "trophy"} size={11} color={C.sage} />{w}</div>; })}
          </div>
        </div>}
        <button onClick={onClose} style={{ marginTop: 22, width: "100%", padding: 14, borderRadius: 14, background: C.accentLight, border: `1px solid ${C.border}`, color: C.accent, fontSize: 14, fontWeight: 600 }}>close</button>
      </div>
    </div>
  );
}

// ─── Dashboard ─────────────────────────────────────────────────────────────────
function Dashboard({ user, logs, onFeel, onWins, onBreather, onReflect, onPremium, onUpdateUser, onHealed }) {
  const todayLogs = logs.filter((l) => new Date(l.time).toDateString() === new Date().toDateString());
  const allWins = [...new Set(todayLogs.flatMap((l) => l.wins || []))];
  const actions = [
    { key: "feel",    icon: "sparkle", label: "how are you\nfeeling?",  sub: "log one emotion",  bg: C.accent,     fg: "#fff",     ifg: "#fff",     onClick: onFeel },
    { key: "wins",    icon: "trophy",  label: "any wins\ntoday?",       sub: "even tiny ones",   bg: C.sageLight,  fg: C.sage,     ifg: C.sage,     onClick: onWins },
    { key: "breathe", icon: "wind",    label: "need to\nbreathe?",      sub: "anxiety relief",   bg: C.skyLight,   fg: C.sky,      ifg: C.sky,      onClick: onBreather },
    { key: "reflect", icon: "reflect", label: "let's\nreflect",         sub: "talk it through",  bg: C.accentLight,fg: C.accent,   ifg: C.accent,   onClick: onReflect },
  ];

  return (
    <div style={{ padding: "0 18px 120px" }}>
      <div className="fu" style={{ paddingTop: 22, marginBottom: 18, display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontFamily: "'Lora',serif", fontSize: 26, fontWeight: 600, color: C.text, lineHeight: 1.1 }}>{user.name}.</div>
          <div style={{ fontSize: 13, color: C.muted, marginTop: 4 }}>{new Date().toLocaleDateString("en-AE", { weekday: "long", day: "numeric", month: "long" })}</div>
        </div>
        <div style={{ display: "flex", gap: 7, marginTop: 4 }}>
          {user.premium && <button style={{ background: C.accentLight, border: `1px solid ${C.accent}33`, borderRadius: 20, padding: "6px 10px", fontSize: 12, color: C.accent, fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}><Ic n="share" size={12} color={C.accent} />share</button>}
          {!user.premium && <button onClick={onPremium} style={{ background: C.goldLight, border: `1px solid ${C.gold}44`, borderRadius: 20, padding: "6px 10px", fontSize: 12, color: C.gold, fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}><Ic n="crown" size={13} color={C.gold} />Premium</button>}
        </div>
      </div>
      <PersonalNote note={user.personalNote} onSave={(note) => onUpdateUser({ ...user, personalNote: note })} />
      <div className="fu" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
        {actions.map((a) => (
          <button key={a.key} onClick={a.onClick} style={{ background: a.bg, border: `1px solid ${a.fg}22`, borderRadius: 18, padding: "16px 14px", textAlign: "left", display: "flex", flexDirection: "column", gap: 5 }}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: a.fg === "#fff" ? "rgba(255,255,255,.18)" : `${a.ifg}18`, display: "flex", alignItems: "center", justifyContent: "center" }}><Ic n={a.icon} size={17} color={a.ifg} sw={1.8} /></div>
            {a.label.split("\n").map((line, li) => <div key={li} style={{ fontSize: 13, fontWeight: 700, color: a.fg, lineHeight: 1.25 }}>{line}</div>)}
            <div style={{ fontSize: 11, color: a.fg, opacity: 0.6 }}>{a.sub}</div>
          </button>
        ))}
      </div>
      <div className="fu"><RiverMoodMap logs={logs} /></div>
      {allWins.length > 0 && <Card className="fu" style={{ marginBottom: 14 }}>
        <div style={{ fontFamily: "'Lora',serif", fontSize: 15, fontWeight: 600, color: C.text, marginBottom: 3 }}>today's wins</div>
        <div style={{ fontSize: 12, color: C.muted, marginBottom: 10 }}>you showed up. these moments matter.</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
          {allWins.map((w) => <div key={w} style={{ background: C.sageLight, border: `1px solid ${C.sage}44`, borderRadius: 20, padding: "5px 11px", fontSize: 12, color: C.sage, fontWeight: 600, display: "flex", alignItems: "center", gap: 5 }}><Ic n="check" size={11} color={C.sage} />{w}</div>)}
        </div>
      </Card>}
      <button onClick={onHealed} style={{ width: "100%", marginTop: 6, padding: "13px 20px", borderRadius: 16, background: "transparent", border: `1.5px solid ${C.sage}55`, color: C.sage, fontSize: 14, fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
        <Ic n="sunrise" size={16} color={C.sage} /> I'm healed, see you ✦
      </button>
    </div>
  );
}

// ─── Timeline ──────────────────────────────────────────────────────────────────
function Timeline({ logs, wins, onFeel, onWins }) {
  const [detail, setDetail] = useState(null);
  const todayLogs = logs.filter((l) => new Date(l.time).toDateString() === new Date().toDateString()).sort((a, b) => new Date(a.time) - new Date(b.time));

  return (
    <div style={{ padding: "24px 18px 110px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div style={{ fontFamily: "'Lora',serif", fontSize: 20, fontWeight: 600, color: C.text }}>today</div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={onWins} style={{ background: C.sageLight, border: `1px solid ${C.sage}44`, borderRadius: 20, padding: "7px 13px", color: C.sage, fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 5 }}><Ic n="trophy" size={13} color={C.sage} />wins</button>
          <button onClick={onFeel} style={{ background: C.accent, border: "none", borderRadius: 20, padding: "7px 14px", color: "#fff", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 5 }}><Ic n="plus" size={13} color="#fff" />feel</button>
        </div>
      </div>
      {todayLogs.length === 0 ? (
        <div style={{ textAlign: "center", paddingTop: "14vh" }}>
          <div style={{ display: "inline-flex", padding: 16, background: C.accentLight, borderRadius: "50%", marginBottom: 14 }}><Ic n="timeline" size={28} color={C.accent} /></div>
          <div style={{ fontFamily: "'Lora',serif", fontSize: 16, color: C.text, marginBottom: 6 }}>your day is a blank page</div>
          <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.7 }}>log emotions throughout the day<br />and look back at how you moved through it.</div>
        </div>
      ) : (
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: 19, top: 8, bottom: 8, width: 2, background: `linear-gradient(to bottom,${C.accent}55,${C.border})` }} />
          {todayLogs.map((log, i) => (
            <div key={log.id} className="fu" style={{ display: "flex", gap: 14, marginBottom: 14, animationDelay: `${i * 0.07}s` }}>
              <div style={{ width: 40, flexShrink: 0, display: "flex", justifyContent: "center", paddingTop: 4 }}>
                <div style={{ width: 16, height: 16, borderRadius: "50%", background: ec(log.emotion.cat), zIndex: 1, boxShadow: `0 0 0 3px ${C.bg},0 0 0 5px ${ec(log.emotion.cat)}44` }} />
              </div>
              <div style={{ flex: 1 }}>
                <Card onClick={() => setDetail(log)} style={{ padding: "13px 15px", cursor: "pointer" }}>
                  {log.photo && <img src={log.photo} style={{ width: "100%", borderRadius: 10, objectFit: "cover", maxHeight: 130, marginBottom: 10 }} alt="diary" />}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: log.note || log.wins?.length ? 6 : 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <div style={{ width: 26, height: 26, borderRadius: "50%", background: eb(log.emotion.cat), display: "flex", alignItems: "center", justifyContent: "center" }}><Ic n={log.emotion.icon} size={13} color={ec(log.emotion.cat)} /></div>
                      <span style={{ fontWeight: 600, fontSize: 13, color: C.text }}>{log.emotion.label}</span>
                      <span style={{ fontSize: 10, padding: "2px 6px", borderRadius: 10, background: eb(log.emotion.cat), color: ec(log.emotion.cat), fontWeight: 600 }}>{EMO_CAT[log.emotion.cat]?.label}</span>
                    </div>
                    <div style={{ fontSize: 10, color: C.soft }}>{timeStr(new Date(log.time))}</div>
                  </div>
                  {log.note && <div style={{ fontSize: 13, color: "#5a4030", lineHeight: 1.65, fontFamily: "'Lora',serif", fontStyle: "italic", marginBottom: log.wins?.length ? 7 : 0, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>"{log.note}"</div>}
                  {log.wins?.length > 0 && <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                    {log.wins.slice(0, 3).map((w) => { const win = wins.find((x) => x.text === w) || { icon: "trophy" }; return <span key={w} style={{ background: C.sageLight, borderRadius: 10, padding: "3px 8px", fontSize: 11, color: C.sage, fontWeight: 500, display: "flex", alignItems: "center", gap: 4 }}><Ic n={win.icon || "trophy"} size={9} color={C.sage} />{w}</span>; })}
                    {log.wins.length > 3 && <span style={{ fontSize: 11, color: C.muted, padding: "3px 0" }}>+{log.wins.length - 3} more</span>}
                  </div>}
                  <div style={{ fontSize: 10, color: C.soft, marginTop: 6, textAlign: "right" }}>tap to reminisce ›</div>
                </Card>
              </div>
            </div>
          ))}
          <div style={{ textAlign: "center", paddingLeft: 40, marginTop: 6 }}><div style={{ fontSize: 12, color: C.muted }}>{todayLogs.length} {todayLogs.length === 1 ? "entry" : "entries"} today</div></div>
        </div>
      )}
      {detail && <EntryDetail log={detail} wins={wins} onClose={() => setDetail(null)} />}
    </div>
  );
}

// ─── Profile Tab ───────────────────────────────────────────────────────────────
function ProfileTab({ user, logs, onPremium, onLogout, onShare, onNotify, onEmergency, onUpdate, onHealed }) {
  const totalWins = logs.flatMap((l) => l.wins || []).length;
  const streak = (() => { let s = 0, d = new Date(); while (true) { if (logs.some((l) => new Date(l.time).toDateString() === d.toDateString())) { s++; d.setDate(d.getDate() - 1); } else break; } return s; })();

  return (
    <div style={{ padding: "24px 18px 110px" }}>
      <div className="fu" style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ width: 68, height: 68, borderRadius: "50%", margin: "0 auto 12px", background: "radial-gradient(circle at 38% 38%,#eeddc8,#c4a070)", boxShadow: "0 6px 24px rgba(160,120,70,.22)", display: "flex", alignItems: "center", justifyContent: "center" }}><Ic n="person" size={28} color="#8B6540" /></div>
        <div style={{ fontFamily: "'Lora',serif", fontSize: 20, fontWeight: 600, color: C.text }}>{user.name}</div>
        <div style={{ fontSize: 13, color: C.muted, marginTop: 3 }}>{user.email}</div>
        {user.premium && <div style={{ display: "inline-block", marginTop: 8, background: C.goldLight, border: `1px solid ${C.gold}`, borderRadius: 20, padding: "4px 12px", fontSize: 11, color: C.gold, fontWeight: 700 }}>✦ Premium</div>}
      </div>
      <div className="fu" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
        {[{ label: "entries", val: logs.length, icon: "journal" }, { label: "wins", val: totalWins, icon: "trophy" }, { label: "streak", val: streak, icon: "fire" }].map((s) => (
          <Card key={s.label} style={{ textAlign: "center", padding: "13px 8px" }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 5 }}><Ic n={s.icon} size={17} color={C.accent} /></div>
            <div style={{ fontFamily: "'Lora',serif", fontSize: 21, fontWeight: 600, color: C.text }}>{s.val}</div>
            <div style={{ fontSize: 11, color: C.muted }}>{s.label}</div>
          </Card>
        ))}
      </div>
      {[
        { icon: "share", label: "share my journey",    sub: `${(user.shared || []).length} people have access · manage`, onClick: user.premium ? onShare : onPremium },
        { icon: "sms",   label: "notify my people",    sub: `${(user.notifyContacts || []).length} contacts · crisis & weekly alerts`, onClick: user.premium ? onNotify : onPremium },
        { icon: "phone", label: "emergency contacts",  sub: "hotlines + your personal contacts", onClick: onEmergency },
      ].map((item) => (
        <Card key={item.label} className="fu" onClick={item.onClick} style={{ marginBottom: 9, display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.accentLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Ic n={item.icon} size={17} color={C.accent} /></div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{item.label}</div><div style={{ fontSize: 12, color: C.muted, marginTop: 1 }}>{item.sub}</div></div>
          <Ic n="chevron" size={16} color={C.soft} />
        </Card>
      ))}
      {!user.premium && <Card className="fu" style={{ marginBottom: 12, background: C.goldLight, border: `1px solid ${C.gold}44` }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div><div style={{ fontWeight: 600, fontSize: 15, color: C.text, marginBottom: 3, display: "flex", alignItems: "center", gap: 6 }}><Ic n="crown" size={14} color={C.gold} /> Unlock Premium</div><div style={{ fontSize: 12, color: C.muted, lineHeight: 1.5 }}>Unlimited logs · AI chat · Photo diary<br />Family sharing · from AED 29/month</div></div>
          <button onClick={onPremium} style={{ background: C.accent, border: "none", borderRadius: 12, padding: "10px 14px", color: "#fff", fontSize: 13, fontWeight: 600, flexShrink: 0 }}>View plans</button>
        </div>
      </Card>}
      {[{ icon: "bell", label: "Daily reminders" }, { icon: "lock", label: "Privacy & data" }, { icon: "chat", label: "Feedback" }, { icon: "doc", label: "Terms & Privacy" }].map((item) => (
        <Card key={item.label} className="fu" style={{ marginBottom: 8, padding: "13px 16px", display: "flex", alignItems: "center", gap: 12 }}>
          <Ic n={item.icon} size={16} color={C.muted} />
          <span style={{ fontSize: 14, color: C.text, flex: 1 }}>{item.label}</span>
          <Ic n="chevron" size={15} color={C.soft} />
        </Card>
      ))}
      <div style={{ background: C.accentLight, border: `1px solid ${C.border}`, borderRadius: 14, padding: "13px 16px", marginTop: 8, marginBottom: 8 }}>
        <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.65 }}>🔒 Your data is yours alone — encrypted, account-scoped, never accessible to the app owner.</div>
      </div>
      <button onClick={onHealed} style={{ width: "100%", marginTop: 6, padding: 13, borderRadius: 14, background: "transparent", border: `1.5px solid ${C.sage}55`, color: C.sage, fontSize: 14, fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
        <Ic n="sunrise" size={14} color={C.sage} /> I'm healed, see you ✦
      </button>
      <button onClick={onLogout} style={{ width: "100%", marginTop: 8, padding: 13, borderRadius: 14, background: "transparent", border: `1px solid ${C.border}`, color: C.muted, fontSize: 14, fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
        <Ic n="logout" size={14} color={C.muted} /> sign out
      </button>
    </div>
  );
}

// ─── Premium Modal ─────────────────────────────────────────────────────────────
function PremiumModal({ onClose, onUpgrade }) {
  const [plan, setPlan] = useState("monthly");
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(38,28,20,.55)", zIndex: 100, display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={onClose}>
      <div className="si" onClick={(e) => e.stopPropagation()} style={{ background: C.card, borderRadius: "24px 24px 0 0", padding: "20px 24px 40px", width: "100%", maxWidth: 480, maxHeight: "90dvh", overflowY: "auto" }}>
        <div style={{ width: 36, height: 4, background: C.border, borderRadius: 4, margin: "0 auto 18px" }} />
        <div style={{ textAlign: "center", marginBottom: 16 }}>
          <div style={{ display: "inline-flex", padding: 12, background: C.goldLight, borderRadius: "50%", marginBottom: 10 }}><Ic n="crown" size={24} color={C.gold} /></div>
          <div style={{ fontFamily: "'Lora',serif", fontSize: 20, fontWeight: 600, color: C.text, marginBottom: 5 }}>HI, SEE YOU Premium</div>
          <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.65 }}>Unlimited logs · AI reflection · Photo diary<br />Family sharing · Notifications</div>
        </div>
        <div style={{ background: C.accentLight, border: `1px solid ${C.accent}33`, borderRadius: 12, padding: "11px 14px", marginBottom: 14, fontSize: 13, color: C.accent, lineHeight: 1.6 }}>
          <strong>Free:</strong> 1 emotion + 1 wins + 1 reflection/day · Breathe · Emergency contacts
        </div>
        {[
          { key: "monthly",  label: "Monthly",  price: `AED ${PRICING.monthly}/mo`,            sub: "Cancel anytime" },
          { key: "yearly",   label: "Yearly",   price: `AED ${(PRICING.yearly / 12).toFixed(0)}/mo`, sub: `AED ${PRICING.yearly}/yr · Save 43%`, badge: "BEST VALUE" },
          { key: "lifetime", label: "Lifetime", price: `AED ${PRICING.lifetime}`,              sub: "One-time · forever" },
        ].map((p) => (
          <div key={p.key} onClick={() => setPlan(p.key)} style={{ border: `2px solid ${plan === p.key ? C.accent : C.border}`, borderRadius: 14, padding: "13px 16px", marginBottom: 10, background: plan === p.key ? C.accentLight : C.card, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", transition: "all .18s" }}>
            <div><div style={{ fontWeight: 600, fontSize: 14, color: C.text, display: "flex", gap: 8, alignItems: "center" }}>{p.label}{p.badge && <span style={{ fontSize: 9, background: C.accent, color: "#fff", borderRadius: 6, padding: "2px 7px" }}>{p.badge}</span>}</div><div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{p.sub}</div></div>
            <div style={{ fontFamily: "'Lora',serif", fontWeight: 600, fontSize: 15, color: C.accent }}>{p.price}</div>
          </div>
        ))}
        <button onClick={onUpgrade} style={{ width: "100%", padding: 15, borderRadius: 16, background: C.accent, border: "none", color: "#fff", fontSize: 16, fontWeight: 700, marginTop: 8 }}>Start Premium</button>
        <button onClick={onClose} style={{ width: "100%", background: "none", border: "none", color: C.muted, fontSize: 13, marginTop: 12, padding: 8 }}>Maybe later</button>
      </div>
    </div>
  );
}

// ─── Sharing Modal ─────────────────────────────────────────────────────────────
function SharingModal({ user, onClose, onSave }) {
  const [shared, setShared] = useState(user.shared || []);
  const [email, setEmail] = useState("");
  const add = () => { if (!email.trim() || shared.find((s) => s.email === email)) return; setShared((p) => [...p, { email: email.trim(), showDashboard: true, showLogs: false }]); setEmail(""); };
  const toggle = (em, f) => setShared((p) => p.map((s) => s.email === em ? { ...s, [f]: !s[f] } : s));
  const save = () => { onSave({ ...user, shared }); onClose(); };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(38,28,20,.55)", zIndex: 100, display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={onClose}>
      <div className="si" onClick={(e) => e.stopPropagation()} style={{ background: C.card, borderRadius: "24px 24px 0 0", padding: "20px 22px 40px", width: "100%", maxWidth: 480, maxHeight: "88dvh", overflowY: "auto" }}>
        <div style={{ width: 36, height: 4, background: C.border, borderRadius: 4, margin: "0 auto 18px" }} />
        <div style={{ fontFamily: "'Lora',serif", fontSize: 18, fontWeight: 600, color: C.text, marginBottom: 4 }}>share my journey</div>
        <div style={{ fontSize: 13, color: C.muted, marginBottom: 16, lineHeight: 1.65 }}>They only see what you choose — never without your permission. They receive a view-only link via email.</div>
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <input value={email} onChange={(e) => setEmail(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} placeholder="friend@email.com" type="email" style={{ flex: 1, background: C.bg, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: "11px 14px", fontSize: 14, color: C.text }} />
          <button onClick={add} style={{ background: C.accent, border: "none", borderRadius: 12, padding: "11px 16px", color: "#fff", fontSize: 14, fontWeight: 600 }}>add</button>
        </div>
        {shared.length === 0 && <div style={{ textAlign: "center", padding: "14px 0", color: C.muted, fontSize: 13 }}>No one added yet.</div>}
        {shared.map((s) => (
          <div key={s.email} style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 14, padding: "12px 14px", marginBottom: 9 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 9 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 28, height: 28, borderRadius: "50%", background: C.accentLight, display: "flex", alignItems: "center", justifyContent: "center" }}><Ic n="person" size={14} color={C.accent} /></div><div style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{s.email}</div></div>
              <button onClick={() => setShared((p) => p.filter((x) => x.email !== s.email))} style={{ background: "none", border: "none", padding: 4 }}><Ic n="trash" size={13} color={C.soft} /></button>
            </div>
            <div style={{ display: "flex", gap: 7 }}>
              {[{ f: "showDashboard", l: "Emotion river" }, { f: "showLogs", l: "Exact logs" }].map((opt) => (
                <button key={opt.f} onClick={() => toggle(s.email, opt.f)} style={{ flex: 1, padding: "7px 8px", borderRadius: 10, background: s[opt.f] ? C.accentLight : C.card, border: `1.5px solid ${s[opt.f] ? C.accent : C.border}`, display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: s[opt.f] ? C.accent : C.muted, fontWeight: s[opt.f] ? 600 : 400, justifyContent: "center" }}>
                  <Ic n={s[opt.f] ? "eye" : "eyeOff"} size={11} color={s[opt.f] ? C.accent : C.soft} />{opt.l}
                </button>
              ))}
            </div>
          </div>
        ))}
        <button onClick={save} style={{ width: "100%", marginTop: 8, padding: 14, borderRadius: 14, background: C.accent, border: "none", color: "#fff", fontSize: 15, fontWeight: 700 }}>save</button>
      </div>
    </div>
  );
}

// ─── Bottom Nav ────────────────────────────────────────────────────────────────
function BottomNav({ tab, setTab }) {
  const items = [{ key: "home", icon: "home", label: "home" }, { key: "log", icon: "timeline", label: "timeline" }, { key: "profile", icon: "person", label: "me" }];
  return (
    <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480, background: `${C.card}f8`, backdropFilter: "blur(16px)", borderTop: `1px solid ${C.border}`, display: "grid", gridTemplateColumns: "repeat(3,1fr)", paddingBottom: "env(safe-area-inset-bottom,12px)", zIndex: 50 }}>
      {items.map((item) => { const active = tab === item.key; return (
        <button key={item.key} onClick={() => setTab(item.key)} style={{ background: "none", border: "none", padding: "11px 0 7px", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, opacity: active ? 1 : 0.5 }}>
          <Ic n={item.icon} size={20} color={active ? C.accent : C.muted} sw={active ? 2 : 1.5} />
          <div style={{ fontSize: 10, fontWeight: active ? 700 : 400, color: active ? C.accent : C.muted }}>{item.label}</div>
          {active && <div style={{ width: 3, height: 3, borderRadius: "50%", background: C.accent }} />}
        </button>
      ); })}
    </div>
  );
}

// ─── App Root ──────────────────────────────────────────────────────────────────
export default function HiSeeYou() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState("home");
  const [logs, setLogs] = useState(() => { try { const s = localStorage.getItem("hsy_logs"); return s ? JSON.parse(s) : makeDemoLogs(); } catch { return makeDemoLogs(); } });
  const [emotions, setEmotions] = useState(() => { try { return JSON.parse(localStorage.getItem("hsy_emotions") || JSON.stringify(DEFAULT_EMOTIONS)); } catch { return DEFAULT_EMOTIONS; } });
  const [wins, setWins] = useState(() => { try { return JSON.parse(localStorage.getItem("hsy_wins") || JSON.stringify(DEFAULT_WINS)); } catch { return DEFAULT_WINS; } });

  const [showFeel, setShowFeel] = useState(false);
  const [showWins, setShowWins] = useState(false);
  const [showBreather, setShowBreather] = useState(false);
  const [showReflect, setShowReflect] = useState(false);
  const [showPremium, setShowPremium] = useState(false);
  const [showSharing, setShowSharing] = useState(false);
  const [showNotify, setShowNotify] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);
  const [showHealed, setShowHealed] = useState(false);
  const [showReturnedHealed, setShowReturnedHealed] = useState(false);

  useEffect(() => { try { localStorage.setItem("hsy_logs", JSON.stringify(logs)); } catch { } }, [logs]);
  useEffect(() => { try { localStorage.setItem("hsy_emotions", JSON.stringify(emotions)); } catch { } }, [emotions]);
  useEffect(() => { try { localStorage.setItem("hsy_wins", JSON.stringify(wins)); } catch { } }, [wins]);

  const handleAuth = (u) => { setUser(u); if (u.wasHealed) setShowReturnedHealed(true); };
  const updateUser = (u) => setUser(u);

  const handleFeelSave = ({ emotion, intensity, note, photo }) => {
    setLogs((p) => [{ id: uid(), time: new Date().toISOString(), emotion, intensity, note, wins: [], photo: photo || null }, ...p]);
    setShowFeel(false);
  };

  const handleWinsSave = (selWins, photo) => {
    setLogs((p) => {
      const idx = p.findIndex((l) => new Date(l.time).toDateString() === new Date().toDateString());
      if (idx === -1) return [{ id: uid(), time: new Date().toISOString(), emotion: null, intensity: null, note: "", wins: selWins, photo: photo || null }, ...p];
      return p.map((l, i) => i === idx ? { ...l, wins: [...new Set([...(l.wins || []), ...selWins])], photo: photo || l.photo || null } : l);
    });
    setShowWins(false);
  };

  if (!user) return <AuthScreen onAuth={handleAuth} />;
  if (showReturnedHealed) return <ReturnedHealedModal user={user} onUpload={() => setShowReturnedHealed(false)} onFresh={() => setShowReturnedHealed(false)} onSkip={() => setShowReturnedHealed(false)} />;
  if (showHealed) return <HealedScreen user={user} logs={logs} onCancel={() => setShowHealed(false)} />;
  if (showBreather) return <BreatherScreen onBack={() => setShowBreather(false)} emergencyContacts={user.emergencyContacts} />;
  if (showFeel) return <FeelScreen emotions={emotions} onSave={handleFeelSave} onClose={() => setShowFeel(false)} onAddEmotion={(e) => setEmotions((p) => [...p, e])} isPremium={user.premium} />;
  if (showWins) return <WinsScreen wins={wins} onSave={handleWinsSave} onClose={() => setShowWins(false)} onAddWin={(w) => setWins((p) => [...p, w])} isPremium={user.premium} />;
  if (showReflect) return <ReflectScreen logs={logs} onClose={() => setShowReflect(false)} onFeel={() => { setShowReflect(false); setShowFeel(true); }} />;
  if (showEmergency) return <EmergencyScreen contacts={user.emergencyContacts || [...UAE_EMERGENCY]} onClose={() => setShowEmergency(false)} onUpdate={(contacts) => updateUser({ ...user, emergencyContacts: contacts })} />;

  return (
    <div style={{ minHeight: "100dvh", background: C.bg, maxWidth: 480, margin: "0 auto", position: "relative" }}>
      <style>{STYLES}</style>
      <div className="grain" />
      <div style={{ position: "sticky", top: 0, zIndex: 40, background: `${C.bg}ee`, backdropFilter: "blur(14px)", borderBottom: `1px solid ${C.border}`, padding: "13px 20px 10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontFamily: "'Lora',serif", fontSize: 16, fontWeight: 600, color: C.text }}>HI, SEE YOU.</div>
        <div style={{ fontSize: 11, color: C.muted }}>{new Date().toLocaleTimeString("en-AE", { hour: "2-digit", minute: "2-digit" })}</div>
      </div>
      <div style={{ overflowY: "auto" }}>
        {tab === "home" && <Dashboard user={user} logs={logs} onFeel={() => setShowFeel(true)} onWins={() => setShowWins(true)} onBreather={() => setShowBreather(true)} onReflect={() => setShowReflect(true)} onPremium={() => setShowPremium(true)} onUpdateUser={updateUser} onHealed={() => setShowHealed(true)} />}
        {tab === "log" && <Timeline logs={logs} wins={wins} onFeel={() => setShowFeel(true)} onWins={() => setShowWins(true)} />}
        {tab === "profile" && <ProfileTab user={user} logs={logs} onPremium={() => setShowPremium(true)} onLogout={() => setUser(null)} onShare={() => setShowSharing(true)} onNotify={() => setShowNotify(true)} onEmergency={() => setShowEmergency(true)} onUpdate={updateUser} onHealed={() => setShowHealed(true)} />}
      </div>
      <BottomNav tab={tab} setTab={setTab} />
      {showPremium && <PremiumModal onClose={() => setShowPremium(false)} onUpgrade={() => { updateUser({ ...user, premium: true }); setShowPremium(false); }} />}
      {showSharing && <SharingModal user={user} onClose={() => setShowSharing(false)} onSave={(u) => { updateUser(u); setShowSharing(false); }} />}
      {showNotify && <NotifySetupModal user={user} onClose={() => setShowNotify(false)} onSave={(u) => { updateUser(u); setShowNotify(false); }} />}
    </div>
  );
}

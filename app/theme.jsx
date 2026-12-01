'use client';
import {useEffect,useState} from 'react';
export function ThemeToggle(){const [dark,setDark]=useState(false);useEffect(()=>{const d=localStorage.getItem('psb-theme')==='dark';setDark(d);document.documentElement.dataset.theme=d?'dark':'light';},[]);return <button className="icon-button" type="button" aria-label={dark?'Mode terang':'Mode gelap'} onClick={()=>{const d=!dark;setDark(d);document.documentElement.dataset.theme=d?'dark':'light';localStorage.setItem('psb-theme',d?'dark':'light');}}>{dark?'☀':'☾'}</button>;}

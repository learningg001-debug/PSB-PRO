'use client';
import {useFormStatus} from 'react-dom';
export function PendingButton({children,disabled,...props}){const {pending}=useFormStatus();return <button type="submit" className="button primary" {...props} disabled={disabled||pending} aria-busy={pending}>{pending?<><span className="spinner" aria-hidden="true"/>Memproses…</>:children}</button>;}

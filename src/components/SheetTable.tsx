'use client';
import { useState, useMemo, useRef } from 'react';
import { useReactTable, getCoreRowModel, getSortedRowModel, getFilteredRowModel, flexRender, type SortingState, type ColumnDef } from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import type { SheetColumn, SheetRow } from '@/lib/supabase';
import { ArrowUpDown, Search, Video, Music, FileText, ExternalLink, Calendar } from 'lucide-react';

interface SheetTableProps { columns: SheetColumn[]; rows: SheetRow[]; layoutType?: string; }

function renderCell(value: unknown, type: string) {
  if (value === null || value === undefined || value === '') return <span className="text-slate-400">—</span>;
  const str = String(value);
  switch (type) {
    case 'image': return str.match(/^https?:\/\//) ? <img src={str} alt="" className="w-12 h-12 object-cover rounded-lg border border-slate-200 dark:border-slate-700" loading="lazy" /> : <span className="text-slate-400">—</span>;
    case 'video': return <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400"><Video className="w-4 h-4" /><a href={str} target="_blank" rel="noopener noreferrer" className="text-sm hover:underline truncate max-w-[150px]">Watch</a></div>;
    case 'currency': return <span className="font-semibold text-emerald-600 dark:text-emerald-400">{str}</span>;
    case 'percentage': return <span className="font-semibold text-blue-600 dark:text-blue-400">{str}</span>;
    case 'date': return <span className="text-slate-600 dark:text-slate-300 flex items-center gap-1"><Calendar className="w-3 h-3" />{str}</span>;
    case 'number': return <span className="font-mono text-slate-700 dark:text-slate-300">{str}</span>;
    case 'external_link': return <a href={str} target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline text-sm flex items-center gap-1"><ExternalLink className="w-3 h-3" />{str.length > 30 ? str.slice(0, 30) + '...' : str}</a>;
    default: return <span className="text-slate-700 dark:text-slate-300">{str}</span>;
  }
}

export default function SheetTable({ columns, rows }: SheetTableProps) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState('');
  const parentRef = useRef<HTMLDivElement>(null);
  const tableColumns: ColumnDef<SheetRow>[] = useMemo(() => columns.map((col) => ({ accessorKey: `data.${col.name}`, header: ({ column }) => (<button onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')} className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 dark:hover:text-white transition">{col.name} <ArrowUpDown className="w-3 h-3" /></button>), cell: ({ row }) => renderCell(row.original.data[col.name], col.type) })), [columns]);
  const table = useReactTable({ data: rows, columns: tableColumns, state: { sorting, globalFilter }, onSortingChange: setSorting, onGlobalFilterChange: setGlobalFilter, getCoreRowModel: getCoreRowModel(), getSortedRowModel: getSortedRowModel(), getFilteredRowModel: getFilteredRowModel() });
  const tableRows = table.getRowModel().rows;
  const rowVirtualizer = useVirtualizer({ count: tableRows.length, getScrollElement: () => parentRef.current, estimateSize: () => 48, overscan: 20 });
  return (
    <div className="space-y-4">
      <div className="relative"><Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" /><input value={globalFilter} onChange={e => setGlobalFilter(e.target.value)} placeholder="Search all columns..." className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition shadow-sm" /></div>
      <div ref={parentRef} className="h-[600px] overflow-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm">
        <table className="w-full text-left border-collapse"><thead className="bg-slate-50/80 dark:bg-slate-800/80 backdrop-blur sticky top-0 z-10">{table.getHeaderGroups().map(hg => (<tr key={hg.id}>{hg.headers.map(h => (<th key={h.id} className="px-6 py-4 border-b border-slate-200 dark:border-slate-700 whitespace-nowrap">{flexRender(h.column.columnDef.header, h.getContext())}</th>))}</tr>))}</thead><tbody style={{ height: `${rowVirtualizer.getTotalSize()}px`, position: 'relative' }}>{rowVirtualizer.getVirtualItems().map(virtualRow => { const row = tableRows[virtualRow.index]; return (<tr key={row.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: `${virtualRow.size}px`, transform: `translateY(${virtualRow.start}px)` }}>{row.getVisibleCells().map(cell => (<td key={cell.id} className="px-6 py-2 border-b border-slate-100 dark:border-slate-800/50 whitespace-nowrap">{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>))}</tr>); })}</tbody></table>
        {tableRows.length === 0 && <div className="py-20 text-center"><Search className="w-12 h-12 text-slate-300 mx-auto mb-4" /><p className="text-slate-500">No matching data found</p></div>}
      </div>
      <div className="flex items-center justify-between text-xs text-slate-500 px-2"><span>Showing {tableRows.length} total rows</span><span>Sort by clicking column headers</span></div>
    </div>
  );
}
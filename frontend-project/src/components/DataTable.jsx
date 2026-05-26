function DataTable({ columns, rows, emptyMessage = "No records found.", renderActions }) {
  return (
    <div className="w-full overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
          <thead className="bg-slate-50/50 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="px-6 py-4">
                  {column.label}
                </th>
              ))}
              {renderActions ? <th className="px-6 py-4 text-right">Actions</th> : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 bg-white">
            {rows.length ? (
              rows.map((row) => (
                <tr key={row.id || row._id} className="transition-colors hover:bg-slate-50/80">
                  {columns.map((column) => (
                    <td key={column.key} className="px-6 py-4 text-slate-600">
                      {column.render ? column.render(row) : row[column.key]}
                    </td>
                  ))}
                  {renderActions ? (
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end">
                        {renderActions(row)}
                      </div>
                    </td>
                  ) : null}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length + (renderActions ? 1 : 0)}
                  className="px-6 py-20 text-center text-sm text-slate-400"
                >
                  <div className="flex flex-col items-center justify-center">
                    <p>{emptyMessage}</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DataTable;

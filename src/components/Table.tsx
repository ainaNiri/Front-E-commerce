interface TableProps<T> {
  columns: { header: string; accessor: string; className?: string }[]
  data: T[];
  renderRow: (item: T) => React.ReactNode;
}

function Table<T>({
  columns,
  data,
  renderRow,
}: TableProps<T>) {
  return (
    <table className="w-full mt-4">
      <thead>
        <tr className="text-left text-gray-500 text-sm">
          {columns.map((col) => (
            <th key={col.accessor} className={col.className}>{col.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {
          data.map(value => renderRow(value))
        }
      </tbody>
    </table>
  );
};

export default Table;
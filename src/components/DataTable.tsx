// src/components/DataTable.tsx
import React, { useState, useMemo } from 'react';
import { 
  useTable, 
  useSortBy, 
  usePagination, 
  Column, 
  TableInstance, 
  UsePaginationInstanceProps,
  UseSortByInstanceProps,
  UseSortByColumnProps,
  HeaderGroup as ReactTableHeaderGroup,
  Row,
  Cell,
  ColumnInstance,
  UseSortByColumnProps as UseSortByColumnPropsBase
} from 'react-table';

// Extend the base HeaderGroup type to include our custom properties
type HeaderGroup<T extends object> = ReactTableHeaderGroup<T> & {
  isSortable?: boolean;
  isSorted?: boolean;
  isSortedDesc?: boolean;
  getSortByToggleProps: () => any;
  render: (type: string) => React.ReactNode;
};

type DataTableColumn<T extends object> = Column<T> & {
  isSortable?: boolean;
  cell?: (value: any, row: T) => React.ReactNode;
};

interface DataTableProps<T extends object> {
  columns: DataTableColumn<T>[];
  data: T[];
  searchPlaceholder?: string;
  defaultSort?: { column: string; direction: 'asc' | 'desc' };
  pageSizeOptions?: number[];
  className?: string;
}

// Extend the TableInstance type with our custom properties
type TableInstanceWithHooks<T extends object> = 
  TableInstance<T> & 
  UsePaginationInstanceProps<T> & 
  UseSortByInstanceProps<T>;

const DataTable = <T extends object>({ 
  columns, 
  data, 
  searchPlaceholder = 'Search...',
  defaultSort,
  pageSizeOptions = [5, 10, 20, 30, 40, 50],
  className = ''
}: DataTableProps<T>) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = useMemo(() => {
    if (!searchTerm) return data;
    
    const searchLower = searchTerm.toLowerCase();
    return data.filter(item => 
      Object.values(item).some(
        val => String(val).toLowerCase().includes(searchLower)
      )
    );
  }, [data, searchTerm]);

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page,
    prepareRow,
    canPreviousPage,
    canNextPage,
    pageOptions,
    pageCount,
    gotoPage,
    nextPage,
    previousPage,
    setPageSize,
    state: { pageIndex, pageSize }
  } = useTable<T>(
    {
      columns: columns as Column<T>[],
      data: filteredData,
      initialState: { 
        pageIndex: 0,
        pageSize: 10,
        sortBy: defaultSort ? [{ 
          id: defaultSort.column, 
          desc: defaultSort.direction === 'desc' 
        }] : []
      },
      autoResetSortBy: false,
      disableSortRemove: true,
      disableMultiSort: true
    },
    useSortBy,
    usePagination
  ) as TableInstanceWithHooks<T>;

  return (
    <div className={`overflow-x-auto ${className}`}>
      <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-3 sm:space-y-0">
        <div className="relative w-full sm:w-64">
          <label htmlFor="table-search" className="sr-only">Search</label>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
          <input
            id="table-search"
            type="text"
            placeholder={searchPlaceholder}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:ring-2 focus:ring-primary focus:border-primary"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search table data"
          />
        </div>
        <div className="flex items-center space-x-2 text-sm">
          <label htmlFor="rows-per-page" className="whitespace-nowrap">
            Rows per page:
          </label>
          <select
            id="rows-per-page"
            className="border border-gray-300 rounded px-2 py-1"
            value={pageSize}
            onChange={e => setPageSize(Number(e.target.value))}
            aria-label="Rows per page"
          >
            {pageSizeOptions.map(size => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-hidden border border-gray-200 rounded-lg">
        <div className="overflow-x-auto">
          <table 
            {...getTableProps()} 
            className="min-w-full divide-y divide-gray-200"
            aria-label="Data table"
          >
            <thead className="bg-gray-50">
              {headerGroups.map((headerGroup: HeaderGroup<T>, headerGroupIndex: number) => (
                <tr 
                  {...headerGroup.getHeaderGroupProps()}
                  key={`header-group-${headerGroupIndex}`}
                >
                  {headerGroup.headers.map((column: ColumnInstance<T>, columnIndex: number) => {
                    const sortable = column.isSortable !== false;
                    const sortProps = sortable && 'getSortByToggleProps' in column 
                      ? column.getSortByToggleProps() 
                      : {};
                    
                    return (
                      <th
                        {...column.getHeaderProps(sortProps)}
                        className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${
                          sortable ? 'cursor-pointer select-none' : ''
                        }`}
                        key={`column-${columnIndex}`}
                        aria-sort={column.isSorted
                          ? column.isSortedDesc
                            ? 'descending'
                            : 'ascending'
                          : 'none'
                        }
                      >
                        <div className="flex items-center">
                          {column.render('Header')}
                          {sortable && (
                            <span className="ml-1">
                              {column.isSorted
                                ? column.isSortedDesc
                                  ? ' ▼'
                                  : ' ▲'
                                : ' ↕'}
                            </span>
                          )}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              ))}
            </thead>
            <tbody
              {...getTableBodyProps()}
              className="bg-white divide-y divide-gray-200"
            >
              {page.length > 0 ? (
                page.map((row: Row<T>, rowIndex: number) => {
                  prepareRow(row);
                  return (
                    <tr 
                      {...row.getRowProps()}
                      className="hover:bg-gray-50 transition-colors duration-150"
                      key={`row-${rowIndex}`}
                    >
                      {row.cells.map((cell: Cell<T>, cellIndex: number) => {
                        const column = columns[cellIndex];
                        const cellValue = cell.value;
                        const cellContent = column.cell && cellValue !== undefined && cellValue !== null
                          ? column.cell(cellValue, row.original)
                          : cell.render('Cell');
                        
                        return (
                          <td
                            {...cell.getCellProps()}
                            className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                            key={`cell-${rowIndex}-${cellIndex}`}
                          >
                            {cellContent}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td 
                    colSpan={columns.length} 
                    className="px-6 py-8 text-center text-sm text-gray-500"
                  >
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <svg 
                        className="w-12 h-12 text-gray-300" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24" 
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={1.5} 
                          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                        />
                      </svg>
                      <p className="text-gray-500">No records found</p>
                      {searchTerm && (
                        <button
                          onClick={() => setSearchTerm('')}
                          className="mt-2 text-sm text-primary hover:text-primary-dark font-medium"
                        >
                          Clear search
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
          <div className="text-sm text-gray-700">
            Showing <span className="font-medium">{filteredData.length === 0 ? 0 : pageIndex * pageSize + 1}</span> to{' '}
            <span className="font-medium">
              {Math.min((pageIndex + 1) * pageSize, filteredData.length)}
            </span>{' '}
            of <span className="font-medium">{filteredData.length}</span> result{filteredData.length !== 1 ? 's' : ''}
          </div>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => gotoPage(0)}
              disabled={!canPreviousPage}
              className={`p-2 border rounded-l-md ${
                !canPreviousPage 
                  ? 'text-gray-300 cursor-not-allowed' 
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
              aria-label="First page"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => previousPage()}
              disabled={!canPreviousPage}
              className={`p-2 border-t border-b border-r ${
                !canPreviousPage 
                  ? 'text-gray-300 cursor-not-allowed' 
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
              aria-label="Previous page"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <div className="px-3 py-1 text-sm text-gray-700">
              Page{' '}
              <span className="font-medium">
                {pageOptions.length ? pageIndex + 1 : 0}
              </span>{' '}
              of <span className="font-medium">{pageOptions.length || 1}</span>
            </div>
            
            <button
              onClick={() => nextPage()}
              disabled={!canNextPage}
              className={`p-2 border-t border-b border-l ${
                !canNextPage 
                  ? 'text-gray-300 cursor-not-allowed' 
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
              aria-label="Next page"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <button
              onClick={() => gotoPage(pageCount - 1)}
              disabled={!canNextPage}
              className={`p-2 border rounded-r-md ${
                !canNextPage 
                  ? 'text-gray-300 cursor-not-allowed' 
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
              aria-label="Last page"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
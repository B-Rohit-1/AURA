declare module 'react-table' {
  import { ComponentType, CSSProperties, ReactNode } from 'react';

  export interface Column<D extends object = {}> {
    Header: string | ((props: any) => ReactNode);
    accessor: string | ((originalRow: D) => any);
    Cell?: (props: { value: any; row: { original: D } }) => ReactNode;
    columns?: Column<D>[];
    id?: string;
    width?: number | string;
    minWidth?: number;
    maxWidth?: number;
    sortable?: boolean;
    filterable?: boolean;
    style?: CSSProperties;
    className?: string;
    headerClassName?: string;
    headerStyle?: CSSProperties;
    sortType?: string | ((a: any, b: any) => number);
    defaultCanSort?: boolean;
    disableSortBy?: boolean;
    disableFilters?: boolean;
    Filter?: ComponentType<{ column: ColumnInstance<D> }>;
    filter?: string | ((rows: Row<D>[], id: string, filterValue: any) => Row<D>[]);
    aggregate?: (leafValues: any[], aggregatedValues: any[]) => any;
    Aggregated?: ComponentType<{ value: any; row: { original: D } }>;
    aggregateValue?: (values: any[], row: Row<D>, column: Column<D>) => any;
  }

  export interface UseTableInstanceProps<D extends object = {}> {
    columns: Column<D>[];
    data: D[];
    initialState?: Partial<TableState<D>>;
    stateReducer?: (
      newState: TableState<D>,
      action: ActionType,
      previousState: TableState<D>,
      instance?: TableInstance<D>
    ) => TableState<D>;
    useControlledState?: (state: TableState<D>, meta: Meta<D>) => TableState<D>;
    defaultColumn?: Partial<Column<D>>;
    getSubRows?: (row: D) => D[];
    getRowId?: (row: D, relativeIndex: number, parent?: Row<D>) => string;
    autoResetFilters?: boolean;
    autoResetSortBy?: boolean;
    autoResetPage?: boolean;
    autoResetSelectedRows?: boolean;
    autoResetSortBy?: boolean;
    autoResetPageIndex?: boolean;
    autoResetExpanded?: boolean;
    autoResetGroupBy?: boolean;
    autoResetSelectedRows?: boolean;
    autoResetState?: boolean;
    disableMultiSort?: boolean;
    disableSortRemove?: boolean;
    disableMultiSortBy?: boolean;
    isMultiSortEvent?: (e: React.MouseEvent) => boolean;
    maxMultiSortColCount?: number;
    disableSortBy?: boolean;
    disableGlobalFilter?: boolean;
    globalFilter?: string | ((rows: Row<D>[], ids: string[], filterValue: any) => Row<D>[]);
    filterTypes?: Record<string, FilterType<D>>;
    defaultCanFilter?: boolean;
    defaultCanSort?: boolean;
    defaultCanGroupBy?: boolean;
    defaultColumn?: Partial<Column<D>>;
    defaultFilter?: string | ((rows: Row<D>[], id: string, filterValue: any) => Row<D>[]);
    defaultSortDesc?: boolean;
    defaultSortBy?: string[];
    disableMultiSort?: boolean;
    disableSortBy?: boolean;
    disableSortRemove?: boolean;
    isMultiSortEvent?: (e: React.MouseEvent) => boolean;
    manualSorting?: boolean;
    manualFilters?: boolean;
    manualPagination?: boolean;
    manualGlobalFilter?: boolean;
    manualSortBy?: boolean;
    manualGroupBy?: boolean;
    manualExpandedKey?: string;
    pageCount?: number;
    autoResetPage?: boolean;
    autoResetPageIndex?: boolean;
    autoResetExpanded?: boolean;
    autoResetGroupBy?: boolean;
    autoResetSelectedRows?: boolean;
    autoResetSortBy?: boolean;
    autoResetFilters?: boolean;
    autoResetGlobalFilter?: boolean;
    autoResetHiddenColumns?: boolean;
    autoResetResize?: boolean;
    autoResetHiddenColumns?: boolean;
    autoResetSortBy?: boolean;
    autoResetPage?: boolean;
    autoResetPageIndex?: boolean;
    autoResetExpanded?: boolean;
    autoResetGroupBy?: boolean;
    autoResetSelectedRows?: boolean;
    autoResetState?: boolean;
    debug?: boolean;
  }

  export interface TableState<D extends object = {}> {
    hiddenColumns?: string[];
    sortBy: Array<{ id: string; desc: boolean }>;
    filters: Array<{ id: string; value: any }>;
    pageIndex: number;
    pageSize: number;
    pageCount: number;
    selectedRowIds: Record<string, boolean>;
    groupBy: string[];
    expanded: Record<string, boolean>;
    columnResizing: {
      startX?: number;
      columnWidth?: number;
      headerIdWidths: Record<string, number>;
      columnWidths: Record<string, number>;
      isResizingColumn?: string;
    };
  }

  export interface TableInstance<D extends object = {}> {
    getTableProps: (props?: any) => any;
    getTableBodyProps: (props?: any) => any;
    headerGroups: HeaderGroup<D>[];
    rows: Row<D>[];
    prepareRow: (row: Row<D>) => void;
    page: Row<D>[];
    canPreviousPage: boolean;
    canNextPage: boolean;
    pageOptions: number[];
    pageCount: number;
    gotoPage: (pageIndex: number) => void;
    nextPage: () => void;
    previousPage: () => void;
    setPageSize: (pageSize: number) => void;
    setHiddenColumns: (hiddenColumns: string[]) => void;
    setGlobalFilter: (filterValue: any) => void;
    setFilter: (columnId: string, value: any) => void;
    setAllFilters: (filters: Array<{ id: string; value: any }>) => void;
    setSortBy: (sortBy: Array<{ id: string; desc: boolean }>) => void;
    setGroupBy: (groupBy: string[]) => void;
    setExpanded: (expanded: Record<string, boolean>) => void;
    toggleSortBy: (columnId: string, descending: boolean, isMulti: boolean) => void;
    toggleRowSelected: (rowId: string, set?: boolean) => void;
    toggleAllRowsSelected: (set?: boolean) => void;
    toggleRowExpanded: (rowId: string, expanded?: boolean) => void;
    toggleAllRowsExpanded: (expanded?: boolean) => void;
    setPageSize: (pageSize: number) => void;
    setPageIndex: (pageIndex: number) => void;
    pageCount: number;
    pageIndex: number;
    pageSize: number;
    page: Row<D>[];
    canPreviousPage: boolean;
    canNextPage: boolean;
    pageOptions: number[];
    gotoPage: (pageIndex: number) => void;
    previousPage: () => void;
    nextPage: () => void;
    setPageSize: (pageSize: number) => void;
    setGlobalFilter: (filterValue: any) => void;
    setFilter: (columnId: string, value: any) => void;
    setAllFilters: (filters: Array<{ id: string; value: any }>) => void;
    setSortBy: (sortBy: Array<{ id: string; desc: boolean }>) => void;
    setGroupBy: (groupBy: string[]) => void;
    setExpanded: (expanded: Record<string, boolean>) => void;
    toggleSortBy: (columnId: string, descending: boolean, isMulti: boolean) => void;
    toggleRowSelected: (rowId: string, set?: boolean) => void;
    toggleAllRowsSelected: (set?: boolean) => void;
    toggleRowExpanded: (rowId: string, expanded?: boolean) => void;
    toggleAllRowsExpanded: (expanded?: boolean) => void;
    setPageSize: (pageSize: number) => void;
    setPageIndex: (pageIndex: number) => void;
    state: TableState<D>;
    dispatch: (action: Action) => void;
    columns: Column<D>[];
    headers: HeaderGroup<D>[];
    flatHeaders: HeaderGroup<D>[];
    visibleColumns: Column<D>[];
    rows: Row<D>[];
    rowsById: Record<string, Row<D>>;
    getTableProps: (props?: any) => any;
    getTableBodyProps: (props?: any) => any;
    headerGroups: HeaderGroup<D>[];
    footerGroups: HeaderGroup<D>[];
    prepareRow: (row: Row<D>) => void;
    page: Row<D>[];
    pageCount: number;
    pageIndex: number;
    pageSize: number;
    canPreviousPage: boolean;
    canNextPage: boolean;
    pageOptions: number[];
    gotoPage: (pageIndex: number) => void;
    previousPage: () => void;
    nextPage: () => void;
    setPageSize: (pageSize: number) => void;
    setHiddenColumns: (hiddenColumns: string[]) => void;
    setGlobalFilter: (filterValue: any) => void;
    setFilter: (columnId: string, value: any) => void;
    setAllFilters: (filters: Array<{ id: string; value: any }>) => void;
    setSortBy: (sortBy: Array<{ id: string; desc: boolean }>) => void;
    setGroupBy: (groupBy: string[]) => void;
    setExpanded: (expanded: Record<string, boolean>) => void;
    toggleSortBy: (columnId: string, descending: boolean, isMulti: boolean) => void;
    toggleRowSelected: (rowId: string, set?: boolean) => void;
    toggleAllRowsSelected: (set?: boolean) => void;
    toggleRowExpanded: (rowId: string, expanded?: boolean) => void;
    toggleAllRowsExpanded: (expanded?: boolean) => void;
    setPageSize: (pageSize: number) => void;
    setPageIndex: (pageIndex: number) => void;
  }

  export interface HeaderGroup<D extends object = {}> {
    headers: HeaderGroup<D>[];
    getHeaderGroupProps: (props?: any) => any;
    getFooterGroupProps: (props?: any) => any;
    getHeaderProps: (props?: any) => any;
    getFooterProps: (props?: any) => any;
    getSortByToggleProps: (props?: any) => any;
    getResizerProps: (props?: any) => any;
    getGroupByToggleProps: (props?: any) => any;
    isSorted: boolean;
    isSortedDesc: boolean | undefined;
    canSort: boolean;
    canFilter: boolean;
    canGroupBy: boolean;
    isGrouped: boolean;
    isResizing: boolean;
    id: string;
    width: number;
    minWidth: number;
    maxWidth: number;
    Header: string | ((props: any) => ReactNode);
    Footer: string | ((props: any) => ReactNode);
    columns: Column<D>[];
    parent?: HeaderGroup<D>;
    depth: number;
    getToggleHiddenProps: (props?: any) => any;
    totalLeft: number;
    totalWidth: number;
    isVisible: boolean;
    placeholderOf?: HeaderGroup<D>;
    colSpan: number;
    rowSpan: number;
    className?: string;
    style?: CSSProperties;
  }

  export interface Row<D extends object = {}> {
    cells: Cell<D>[];
    values: Record<string, any>;
    getRowProps: (props?: any) => any;
    getToggleRowSelectedProps: (props?: any) => any;
    getToggleRowExpandedProps: (props?: any) => any;
    isSelected: boolean;
    isSomeSelected: boolean;
    isExpanded: boolean;
    subRows: Row<D>[];
    original: D;
    index: number;
    id: string;
    depth: number;
  }

  export interface Cell<D extends object = {}> {
    column: Column<D>;
    row: Row<D>;
    value: any;
    getCellProps: (props?: any) => any;
    render: (type: 'Header' | 'Cell' | 'Filter' | 'Aggregated' | string, props?: any) => ReactNode;
  }

  export interface FilterProps<D extends object = {}> {
    column: ColumnInstance<D>;
  }

  export interface ColumnInstance<D extends object = {}> extends Column<D> {
    id: string;
    isVisible: boolean;
    render: (type: string, props?: any) => ReactNode;
    getHeaderProps: (props?: any) => any;
    getFooterProps: (props?: any) => any;
    getFilterProps: (props?: any) => any;
    getCellProps: (props?: any) => any;
    getToggleHiddenProps: (props?: any) => any;
    getSortByToggleProps: (props?: any) => any;
    getGroupByToggleProps: (props?: any) => any;
    getResizerProps: (props?: any) => any;
    isSorted: boolean;
    isSortedDesc: boolean | undefined;
    canSort: boolean;
    canFilter: boolean;
    canGroupBy: boolean;
    isGrouped: boolean;
    isResizing: boolean;
    width: number;
    minWidth: number;
    maxWidth: number;
    parent?: ColumnInstance<D>;
    depth: number;
    placeholderOf?: ColumnInstance<D>;
    colSpan: number;
    rowSpan: number;
  }

  export interface UseSortByColumnProps<D extends object> {
    isSorted: boolean;
    isSortedDesc: boolean | undefined;
    canSort: boolean;
    getSortByToggleProps: (props?: any) => any;
    toggleSortBy: (descending?: boolean, isMulti?: boolean) => void;
    clearSorting: () => void;
  }

  export interface UseFiltersColumnProps<D extends object> {
    canFilter: boolean;
    setFilter: (updater: any) => void;
    filterValue: any;
    preFilteredRows: Row<D>[];
    filteredRows: Row<D>[];
  }

  export interface UseGroupByColumnProps<D extends object> {
    canGroupBy: boolean;
    isGrouped: boolean;
    groupedIndex: number;
    getGroupByToggleProps: (props?: any) => any;
    toggleGroupBy: () => void;
  }

  export interface UseResizeColumnsColumnProps<D extends object> {
    isResizing: boolean;
    getResizerProps: (props?: any) => any;
  }

  export interface UseRowSelectRowProps<D extends object> {
    isSelected: boolean;
    isSomeSelected: boolean;
    toggleRowSelected: (set?: boolean) => void;
    getToggleRowSelectedProps: (props?: any) => any;
  }

  export interface UseExpandedRowProps<D extends object> {
    isExpanded: boolean;
    toggleRowExpanded: (expanded?: boolean) => void;
    getToggleRowExpandedProps: (props?: any) => any;
    subRows: Row<D>[];
  }

  export interface UsePaginationInstanceProps<D extends object> {
    page: Row<D>[];
    canPreviousPage: boolean;
    canNextPage: boolean;
    pageOptions: number[];
    pageCount: number;
    gotoPage: (pageIndex: number) => void;
    nextPage: () => void;
    previousPage: () => void;
    setPageSize: (pageSize: number) => void;
    pageIndex: number;
    pageSize: number;
  }

  export interface UseRowSelectInstanceProps<D extends object> {
    selectedFlatRows: Row<D>[];
    isAllRowsSelected: boolean;
    toggleAllRowsSelected: (set?: boolean) => void;
    getToggleAllRowsSelectedProps: (props?: any) => any;
  }

  export interface UseExpandedInstanceProps<D extends object> {
    expanded: Record<string, boolean>;
    isAllRowsExpanded: boolean;
    toggleAllRowsExpanded: (expanded?: boolean) => void;
    getToggleAllRowsExpandedProps: (props?: any) => any;
  }

  export interface UseGroupByInstanceProps<D extends object> {
    groupBy: string[];
    isAllRowsExpanded: boolean;
    toggleAllRowsExpanded: (expanded?: boolean) => void;
    getToggleAllRowsExpandedProps: (props?: any) => any;
  }

  export interface UseSortByInstanceProps<D extends object> {
    sortBy: Array<{ id: string; desc: boolean }>;
    toggleSortBy: (columnId: string, descending: boolean, isMulti: boolean) => void;
  }

  export interface UseFiltersInstanceProps<D extends object> {
    filters: Array<{ id: string; value: any }>;
    setFilter: (columnId: string, value: any) => void;
    setAllFilters: (filters: Array<{ id: string; value: any }>) => void;
  }

  export interface UsePaginationState<D extends object> {
    pageIndex: number;
    pageSize: number;
  }

  export interface UseSortByState<D extends object> {
    sortBy: Array<{ id: string; desc: boolean }>;
  }

  export interface UseFiltersState<D extends object> {
    filters: Array<{ id: string; value: any }>;
  }

  export interface UseGroupByState<D extends object> {
    groupBy: string[];
  }

  export interface UseExpandedState<D extends object> {
    expanded: Record<string, boolean>;
  }

  export interface UseRowSelectState<D extends object> {
    selectedRowIds: Record<string, boolean>;
  }

  export interface UseResizeColumnsState<D extends object> {
    columnResizing: {
      startX?: number;
      columnWidth?: number;
      headerIdWidths: Record<string, number>;
      columnWidths: Record<string, number>;
      isResizingColumn?: string;
    };
  }

  export interface UseTableOptions<D extends object = {}> extends UseTableInstanceProps<D> {
    columns: Column<D>[];
    data: D[];
    defaultColumn?: Partial<Column<D>>;
    initialState?: Partial<TableState<D>>;
    stateReducer?: (
      newState: TableState<D>,
      action: ActionType,
      previousState: TableState<D>,
      instance?: TableInstance<D>
    ) => TableState<D>;
    useControlledState?: (state: TableState<D>, meta: Meta<D>) => TableState<D>;
    getSubRows?: (row: D) => D[];
    getRowId?: (row: D, relativeIndex: number, parent?: Row<D>) => string;
    autoResetFilters?: boolean;
    autoResetSortBy?: boolean;
    autoResetPage?: boolean;
    autoResetSelectedRows?: boolean;
    autoResetExpanded?: boolean;
    autoResetGroupBy?: boolean;
    autoResetPageIndex?: boolean;
    autoResetHiddenColumns?: boolean;
    autoResetResize?: boolean;
    autoResetState?: boolean;
    disableMultiSort?: boolean;
    disableSortRemove?: boolean;
    disableMultiSortBy?: boolean;
    isMultiSortEvent?: (e: React.MouseEvent) => boolean;
    maxMultiSortColCount?: number;
    disableSortBy?: boolean;
    disableGlobalFilter?: boolean;
    globalFilter?: string | ((rows: Row<D>[], ids: string[], filterValue: any) => Row<D>[]);
    filterTypes?: Record<string, FilterType<D>>;
    defaultCanFilter?: boolean;
    defaultCanSort?: boolean;
    defaultCanGroupBy?: boolean;
    defaultFilter?: string | ((rows: Row<D>[], id: string, filterValue: any) => Row<D>[]);
    defaultSortDesc?: boolean;
    defaultSortBy?: string[];
    manualSorting?: boolean;
    manualFilters?: boolean;
    manualPagination?: boolean;
    manualGlobalFilter?: boolean;
    manualSortBy?: boolean;
    manualGroupBy?: boolean;
    manualExpandedKey?: string;
    pageCount?: number;
    debug?: boolean;
  }

  export interface Meta<D extends object = {}> {
    instance: TableInstance<D>;
    column: ColumnInstance<D>;
    row: Row<D>;
    cell: Cell<D>;
    value: any;
    updateData: (rowIndex: number, columnId: string, value: any) => void;
    data: D[];
    setData: (data: D[]) => void;
  }

  export type ActionType =
    | 'init'
    | 'reset'
    | 'initColumns'
    | 'resetColumns'
    | 'changeColumnOrder'
    | 'changeColumnWidth'
    | 'changePage'
    | 'changePageSize'
    | 'changeSortBy'
    | 'changeFilters'
    | 'changeGroupBy'
    | 'changeExpanded'
    | 'changeSelectedRows'
    | 'changeHiddenColumns'
    | 'changeGlobalFilter'
    | 'changeColumnResizing';

  export interface Action {
    type: ActionType;
    [key: string]: any;
  }

  export interface FilterType<D extends object = {}> {
    (rows: Row<D>[], columnIds: string[], filterValue: any): Row<D>[];
    autoRemove?: (filterValue: any) => boolean;
  }

  export function useTable<D extends object = {}>(
    options: UseTableOptions<D>,
    ...plugins: any[]
  ): TableInstance<D>;

  export function useSortBy<D extends object = {}>(
    hooks: any
  ): void;

  export function useFilters<D extends object = {}>(
    hooks: any
  ): void;

  export function useGroupBy<D extends object = {}>(
    hooks: any
  ): void;

  export function useExpanded<D extends object = {}>(
    hooks: any
  ): void;

  export function usePagination<D extends object = {}>(
    hooks: any
  ): void;

  export function useRowSelect<D extends object = {}>(
    hooks: any
  ): void;

  export function useResizeColumns<D extends object = {}>(
    hooks: any
  ): void;

  export function useFlexLayout<D extends object = {}>(
    hooks: any
  ): void;

  export function useAbsoluteLayout<D extends object = {}>(
    hooks: any
  ): void;

  export function useBlockLayout<D extends object = {}>(
    hooks: any
  ): void;

  export function useColumnOrder<D extends object = {}>(
    hooks: any
  ): void;

  export function useGlobalFilter<D extends object = {}>(
    hooks: any
  ): void;

  export function useAsyncDebounce<F extends (...args: any[]) => any>(
    fn: F,
    wait?: number
  ): F;

  export const actions: {
    init: string;
    reset: string;
    initColumns: string;
    resetColumns: string;
    changeColumnOrder: string;
    changeColumnWidth: string;
    changePage: string;
    changePageSize: string;
    changeSortBy: string;
    changeFilters: string;
    changeGroupBy: string;
    changeExpanded: string;
    changeSelectedRows: string;
    changeHiddenColumns: string;
    changeGlobalFilter: string;
    changeColumnResizing: string;
  };

  export const defaultColumn: Column;

  export const defaultFilter: FilterType;

  export const defaultFilterTypes: Record<string, FilterType>;

  export const defaultColumnOrder: string[];

  export const defaultColumnSizing: {
    minWidth: number;
    width: number;
    maxWidth: number;
  };

  export const defaultGroupByFn: <D extends object>(
    rows: Row<D>[],
    columnId: string
  ) => Record<string, Row<D>[]>;

  export const defaultSortByFn: <D extends object>(
    rows: Row<D>[],
    sortFns: ((rowA: Row<D>, rowB: Row<D>, columnId: string, descending?: boolean) => number)[],
    directions: boolean[]
  ) => Row<D>[];

  export const defaultFilterRows: <D extends object>(
    rows: Row<D>[],
    filterFns: ((row: Row<D>, id: string, filterValue: any) => boolean)[]
  ) => Row<D>[];

  export const defaultGroupBy: <D extends object>(
    rows: Row<D>[],
    columnId: string
  ) => Record<string, Row<D>[]>;

  export const defaultSortBy: <D extends object>(
    rows: Row<D>[],
    sortFns: ((rowA: Row<D>, rowB: Row<D>, columnId: string, descending?: boolean) => number)[],
    directions: boolean[]
  ) => Row<D>[];

  export const defaultFilter: <D extends object>(
    rows: Row<D>[],
    columnId: string,
    filterValue: any
  ) => Row<D>[];

  export const defaultColumnOrder: string[];

  export const defaultColumnSizing: {
    minWidth: number;
    width: number;
    maxWidth: number;
  };

  export const defaultColumn: Column;

  export const defaultFilterTypes: Record<string, FilterType>;

  export const defaultColumnOrder: string[];

  export const defaultColumnSizing: {
    minWidth: number;
    width: number;
    maxWidth: number;
  };

  export const defaultGroupByFn: <D extends object>(
    rows: Row<D>[],
    columnId: string
  ) => Record<string, Row<D>[]>;

  export const defaultSortByFn: <D extends object>(
    rows: Row<D>[],
    sortFns: ((rowA: Row<D>, rowB: Row<D>, columnId: string, descending?: boolean) => number)[],
    directions: boolean[]
  ) => Row<D>[];

  export const defaultFilterRows: <D extends object>(
    rows: Row<D>[],
    filterFns: ((row: Row<D>, id: string, filterValue: any) => boolean)[]
  ) => Row<D>[];

  export const defaultGroupBy: <D extends object>(
    rows: Row<D>[],
    columnId: string
  ) => Record<string, Row<D>[]>;

  export const defaultSortBy: <D extends object>(
    rows: Row<D>[],
    sortFns: ((rowA: Row<D>, rowB: Row<D>, columnId: string, descending?: boolean) => number)[],
    directions: boolean[]
  ) => Row<D>[];

  export const defaultFilter: <D extends object>(
    rows: Row<D>[],
    columnId: string,
    filterValue: any
  ) => Row<D>[];

  export const defaultColumnOrder: string[];

  export const defaultColumnSizing: {
    minWidth: number;
    width: number;
    maxWidth: number;
  };

  export const defaultColumn: Column;

  export const defaultFilterTypes: Record<string, FilterType>;

  export const defaultColumnOrder: string[];

  export const defaultColumnSizing: {
    minWidth: number;
    width: number;
    maxWidth: number;
  };

  export const defaultGroupByFn: <D extends object>(
    rows: Row<D>[],
    columnId: string
  ) => Record<string, Row<D>[]>;

  export const defaultSortByFn: <D extends object>(
    rows: Row<D>[],
    sortFns: ((rowA: Row<D>, rowB: Row<D>, columnId: string, descending?: boolean) => number)[],
    directions: boolean[]
  ) => Row<D>[];

  export const defaultFilterRows: <D extends object>(
    rows: Row<D>[],
    filterFns: ((row: Row<D>, id: string, filterValue: any) => boolean)[]
  ) => Row<D>[];

  export const defaultGroupBy: <D extends object>(
    rows: Row<D>[],
    columnId: string
  ) => Record<string, Row<D>[]>;

  export const defaultSortBy: <D extends object>(
    rows: Row<D>[],
    sortFns: ((rowA: Row<D>, rowB: Row<D>, columnId: string, descending?: boolean) => number)[],
    directions: boolean[]
  ) => Row<D>[];

  export const defaultFilter: <D extends object>(
    rows: Row<D>[],
    columnId: string,
    filterValue: any
  ) => Row<D>[];

  export const defaultColumnOrder: string[];

  export const defaultColumnSizing: {
    minWidth: number;
    width: number;
    maxWidth: number;
  };

  export const defaultColumn: Column;

  export const defaultFilterTypes: Record<string, FilterType>;

  export const defaultColumnOrder: string[];

  export const defaultColumnSizing: {
    minWidth: number;
    width: number;
    maxWidth: number;
  };

  export const defaultGroupByFn: <D extends object>(
    rows: Row<D>[],
    columnId: string
  ) => Record<string, Row<D>[]>;

  export const defaultSortByFn: <D extends object>(
    rows: Row<D>[],
    sortFns: ((rowA: Row<D>, rowB: Row<D>, columnId: string, descending?: boolean) => number)[],
    directions: boolean[]
  ) => Row<D>[];

  export const defaultFilterRows: <D extends object>(
    rows: Row<D>[],
    filterFns: ((row: Row<D>, id: string, filterValue: any) => boolean)[]
  ) => Row<D>[];

  export const defaultGroupBy: <D extends object>(
    rows: Row<D>[],
    columnId: string
  ) => Record<string, Row<D>[]>;

  export const defaultSortBy: <D extends object>(
    rows: Row<D>[],
    sortFns: ((rowA: Row<D>, rowB: Row<D>, columnId: string, descending?: boolean) => number)[],
    directions: boolean[]
  ) => Row<D>[];

  export const defaultFilter: <D extends object>(
    rows: Row<D>[],
    columnId: string,
    filterValue: any
  ) => Row<D>[];

  export const defaultColumnOrder: string[];

  export const defaultColumnSizing: {
    minWidth: number;
    width: number;
    maxWidth: number;
  };

  export const defaultColumn: Column;

  export const defaultFilterTypes: Record<string, FilterType>;

  export const defaultColumnOrder: string[];

  export const defaultColumnSizing: {
    minWidth: number;
    width: number;
    maxWidth: number;
  };

  export const defaultGroupByFn: <D extends object>(
    rows: Row<D>[],
    columnId: string
  ) => Record<string, Row<D>[]>;

  export const defaultSortByFn: <D extends object>(
    rows: Row<D>[],
    sortFns: ((rowA: Row<D>, rowB: Row<D>, columnId: string, descending?: boolean) => number)[],
    directions: boolean[]
  ) => Row<D>[];

  export const defaultFilterRows: <D extends object>(
    rows: Row<D>[],
    filterFns: ((row: Row<D>, id: string, filterValue: any) => boolean)[]
  ) => Row<D>[];

  export const defaultGroupBy: <D extends object>(
    rows: Row<D>[],
    columnId: string
  ) => Record<string, Row<D>[]>;

  export const defaultSortBy: <D extends object>(
    rows: Row<D>[],
    sortFns: ((rowA: Row<D>, rowB: Row<D>, columnId: string, descending?: boolean) => number)[],
    directions: boolean[]
  ) => Row<D>[];

  export const defaultFilter: <D extends object>(
    rows: Row<D>[],
    columnId: string,
    filterValue: any
  ) => Row<D>[];

  export const defaultColumnOrder: string[];

  export const defaultColumnSizing: {
    minWidth: number;
    width: number;
    maxWidth: number;
  };

  export const defaultColumn: Column;

  export const defaultFilterTypes: Record<string, FilterType>;

  export const defaultColumnOrder: string[];

  export const defaultColumnSizing: {
    minWidth: number;
    width: number;
    maxWidth: number;
  };

  export const defaultGroupByFn: <D extends object>(
    rows: Row<D>[],
    columnId: string
  ) => Record<string, Row<D>[]>;

  export const defaultSortByFn: <D extends object>(
    rows: Row<D>[],
    sortFns: ((rowA: Row<D>, rowB: Row<D>, columnId: string, descending?: boolean) => number)[],
    directions: boolean[]
  ) => Row<D>[];

  export const defaultFilterRows: <D extends object>(
    rows: Row<D>[],
    filterFns: ((row: Row<D>, id: string, filterValue: any) => boolean)[]
  ) => Row<D>[];

  export const defaultGroupBy: <D extends object>(
    rows: Row<D>[],
    columnId: string
  ) => Record<string, Row<D>[]>;

  export const defaultSortBy: <D extends object>(
    rows: Row<D>[],
    sortFns: ((rowA: Row<D>, rowB: Row<D>, columnId: string, descending?: boolean) => number)[],
    directions: boolean[]
  ) => Row<D>[];

  export const defaultFilter: <D extends object>(
    rows: Row<D>[],
    columnId: string,
    filterValue: any
  ) => Row<D>[];

  export const defaultColumnOrder: string[];

  export const defaultColumnSizing: {
    minWidth: number;
    width: number;
    maxWidth: number;
  };
}

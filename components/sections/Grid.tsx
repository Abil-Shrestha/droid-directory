
import { cn } from '@/lib/utils'
import React, { Children, ReactNode, forwardRef, isValidElement, useMemo } from 'react'
import styles from './Grid.module.css'
import GridCircle from '@/components/sections/grid-circle'


type GridPosition = number | string | [number, number]
type ResponsiveValue<T> = T | { xs?: T; sm?: T; smd?: T; md?: T; lg?: T }

interface SystemProps {
  guideWidth?: number | string
  guideColor?: string
  crossColor?: string
  maxWidth?: number | string
  children: ReactNode
  minWidth?: number | string
  debug?: boolean
  className?: string
  lazyLayout?: boolean
  dashedGuides?: boolean
  unstable_useContainer?: boolean
}

interface GridProps {
  height?: string | number | ResponsiveValue<string | number>
  as?: React.ElementType
  id?: string
  lazyHydrateWhenVisible?: boolean
  rows: ResponsiveValue<number>
  columns: ResponsiveValue<number>
  children: ReactNode
  className?: string
  style?: React.CSSProperties
  noSystemBorder?: boolean
  dashedGuides?: boolean
  hideGuides?: boolean | 'row' | 'column'
}

interface CellProps {
  as?: React.ElementType
  row?: ResponsiveValue<GridPosition>
  column?: ResponsiveValue<GridPosition>
  children: ReactNode
  solid?: boolean
  noPadding?: boolean
  overflow?: boolean
  className?: string
  style?: React.CSSProperties
  behindGrid?: boolean
  hide?: ('xs' | 'sm' | 'smd' | 'md' | 'lg')[]
}

const CHAR_WIDTHS = {
  '0': 680, '1': 406, '2': 630, '3': 626, '4': 651, '5': 641, '6': 636, '7': 589, '8': 625, '9': 638,
  'A': 695, 'B': 688, 'C': 711, 'D': 708, 'E': 610, 'F': 596, 'G': 718, 'H': 709, 'I': 282, 'J': 608,
  'K': 670, 'L': 584, 'M': 890, 'N': 742, 'O': 756, 'P': 658, 'Q': 750, 'R': 681, 'S': 659, 'T': 596,
  'U': 695, 'V': 694, 'W': 938, 'X': 659, 'Y': 652, 'Z': 561, 'a': 590, 'b': 611, 'c': 569, 'd': 611,
  'e': 582, 'f': 416, 'g': 611, 'h': 592, 'i': 258, 'j': 284, 'k': 610, 'l': 299, 'm': 885, 'n': 592,
  'o': 594, 'p': 611, 'q': 611, 'r': 398, 's': 546, 't': 414, 'u': 587, 'v': 562, 'w': 830, 'x': 608,
  'y': 555, 'z': 565, '!': 230, '@': 930, '#': 515, '$': 659, '%': 794, '^': 408, '&': 651, '*': 433,
  '(': 325, ')': 325, '_': 564, '+': 565, '-': 425, '=': 648, '[': 352, ']': 352, '{': 426, '}': 426,
  ';': 298, "'": 192, ':': 298, '"': 369, ',': 215, '.': 215, '/': 496, '<': 545, '>': 549, '?': 577,
  '~': 532, '\\': 492, '|': 275
}

function formatSize(size: number | string): string {
  return typeof size === 'number' ? `${size}px` : size
}

function processResponsiveValue<T, U = T>(value: ResponsiveValue<T>, processor?: (value: T, fallback?: U) => U, fallback?: U): ResponsiveValue<U> {
  if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
    const processed = {
      xs: processor ? processor(value.xs as T, fallback) : (value.xs as unknown as U),
      sm: processor ? processor(value.sm as T, fallback) : (value.sm as unknown as U),
      smd: processor ? processor(value.smd as T, fallback) : (value.smd as unknown as U),
      md: processor ? processor(value.md as T, fallback) : (value.md as unknown as U),
      lg: processor ? processor(value.lg as T, fallback) : (value.lg as unknown as U),
    };
    // Fill in missing values with the nearest defined value
    if (processed.smd === undefined) processed.smd = processed.md || processed.sm;
    if (processed.md === undefined) processed.md = processed.smd || processed.sm;
    if (processed.lg === undefined) processed.lg = processed.md || processed.smd || processed.sm;
    return processed;
  }
  const processed = processor ? processor(value as T, fallback) : (value as unknown as U)
  return { xs: processed, sm: processed, smd: processed, md: processed, lg: processed }
}

function gridPositionToString(position: GridPosition): string {
  if (typeof position === 'number') {
    return position < 0 ? `span 1 / ${position}` : `${position} / span 1`
  }
  if (Array.isArray(position)) {
    return `${position[0]} / ${position[1]}`
  }
  return position
}

function gridPositionToSpan(position: GridPosition): number | 'auto' {
  if (typeof position === 'number') {
    return 1;
  }
  if (Array.isArray(position)) {
    return position[1] - position[0];
  }
  if (position === 'auto') {
    return 'auto';
  }
  if (typeof position === 'string') {
    const [start, end] = position.split('/');
    return Number(end) - Number(start);
  }
  return 1; // Default case
}

function normalizeGridPosition(position: GridPosition, fallback?: number): [number, number] {
  if (typeof position === 'number') {
    return position < 0 ? [1, position] : [position, position + 1]
  }
  if (Array.isArray(position)) {
    return position
  }
  if (typeof position === 'string') {
    const [start, end] = position.split('/')
    const startNum = Number(start)
    const endNum = Number(end)
    return [(startNum > 0 || startNum < 0) && Number.isNaN(endNum) ? startNum : Number(start), endNum]
  }
  if (fallback !== undefined) {
    return [1, fallback + 1]
  }
  throw new Error('Invalid grid position')
}

function processGridValue(value: ResponsiveValue<GridPosition>, processor: (value: GridPosition, fallback?: number) => [number, number], fallback?: number) {
  return processResponsiveValue(value, (v, f) => processor(v, f), fallback)
}

function processHeightValue(height: string | number): string {
  if (height === 'fit-content' || height === 'auto') {
    return 'fit-content'
  }
  if (typeof height === 'number') {
    return `${height}px`
  }
  if (height && typeof height === 'string' && height.includes('var(') && height.includes(')')) {
    return height
  }
  return 'calc(var(--width) / var(--grid-columns) * var(--grid-rows))'
}

function generateResponsiveStyles(property: string, values: ResponsiveValue<any>): React.CSSProperties {
  return {
    [property]: values.xs,
    [`@media (minWidth: 640px)`]: { [property]: values.sm },
    [`@media (minWidth: 905px)`]: { [property]: values.smd },
    [`@media (minWidth: 1024px)`]: { [property]: values.md },
    [`@media (minWidth: 1280px)`]: { [property]: values.lg },
  }
}

const System = forwardRef<HTMLDivElement, SystemProps>(({
  guideWidth,
  guideColor,
  crossColor,
  maxWidth,
  children,
  minWidth,
  debug,
  className,
  lazyLayout,
  dashedGuides,
  unstable_useContainer,
  ...props
}, ref) => {
  const Wrapper = unstable_useContainer ? 'div' : React.Fragment
  const wrapperProps = unstable_useContainer ? { className: styles.unstable_gridSystemWrapper } : {}

  return (
    <Wrapper {...wrapperProps}>
      <div className={styles.gridSystemContentWrapper}>
        <div
          ref={ref}
          className={cn(styles.gridSystem, className, {
            [styles.systemDebug]: debug,
            [styles.systemDashed]: dashedGuides,
            [styles.gridSystemLazyLayout]: lazyLayout,
          })}
          style={{
            '--guide-width': formatSize(guideWidth),
            '--max-width': formatSize(maxWidth),
            '--min-width': formatSize(minWidth),
            '--guide-color': guideColor,
            '--cross-color': crossColor,
          } as React.CSSProperties}
          {...props}
        >
          {Children.toArray(children).slice(0, 2)}
          <div className={styles.gridSystemLazyContent}>
            {Children.toArray(children).slice(2)}
          </div>
          {debug && <div className={styles.systemDebugOverlay} />}
        </div>
      </div>
    </Wrapper>
  )
})

System.displayName = 'Grid.System'

const Grid = forwardRef<HTMLElement, GridProps>(function Grid(props, ref) {
  const {
    height = 'fit-content',
    as: Component = 'section',
    id,
    lazyHydrateWhenVisible,
    rows,
    columns,
    children,
    className,
    style,
    noSystemBorder,
    hideGuides,
    ...rest
  } = props

  const processedColumns = useMemo(() => processResponsiveValue(columns), [columns])
  const processedRows = useMemo(() => processResponsiveValue(rows), [rows])
  const processedHeight = useMemo(() => processResponsiveValue(height), [height])

  const heightStyles = useMemo(() => ({
    xs: processHeightValue(processedHeight.xs),
    sm: processHeightValue(processedHeight.sm),
    smd: processHeightValue(processedHeight.smd),
    md: processHeightValue(processedHeight.md),
    lg: processHeightValue(processedHeight.lg),
  }), [processedHeight])

  const solidCells = useMemo(() =>
    Children.toArray(children)
      .filter(isValidElement)
      .filter(child => child.props.solid && child.props.row && child.props.column)
      .map(child => {
        const { row, column } = child.props
        if (!row || !column) throw Error("Invalid props passed to Grid.Cell")

        const processedRow = processGridValue(row, normalizeGridPosition, rows as number)
        const processedColumn = processGridValue(column, normalizeGridPosition, columns as number)

        return {
          xs: { row: processedRow.xs, column: processedColumn.xs },
          sm: { row: processedRow.sm, column: processedColumn.sm },
          smd: { row: processedRow.smd, column: processedColumn.smd },
          md: { row: processedRow.md, column: processedColumn.md },
          lg: { row: processedRow.lg, column: processedColumn.lg },
        }
      }),
    [children, columns, rows]
  )

  const responsiveClipSpans = useMemo(() => ({
    xs: solidCells.map(cell => cell.xs),
    sm: solidCells.map(cell => cell.sm),
    smd: solidCells.map(cell => cell.smd),
    md: solidCells.map(cell => cell.md),
    lg: solidCells.map(cell => cell.lg),
  }), [solidCells])

  const LazyWrapper = lazyHydrateWhenVisible ? LazyHydrate : React.Fragment

  return (
    <LazyWrapper {...(lazyHydrateWhenVisible ? { whenVisible: true } : {})}>
      <Component
        aria-hidden={rest['aria-hidden']}
        className={cn(styles.grid, className)}
        data-grid=""
        id={id}
        ref={ref}
        style={{
          ...generateResponsiveStyles('--grid-rows', processedRows),
          ...generateResponsiveStyles('--grid-columns', processedColumns),
          ...generateResponsiveStyles('--height', heightStyles),
          ...(noSystemBorder ? { borderBottom: 'none' } : {}),
          ...style,
        }}
        {...rest}
      >
        {children}
        <GridGuides
          {...rest}
          columns={processedColumns}
          rows={processedRows}
          hideGuides={hideGuides}
          responsiveClipSpans={responsiveClipSpans}
        />
      </Component>
    </LazyWrapper>
  )
})

Grid.displayName = 'Grid'

const Cell = forwardRef<HTMLElement, CellProps>(function Cell(props, ref) {
  const {
    as: Component = 'div',
    row = 'auto',
    column = 'auto',
    children,
    solid,
    noPadding,
    overflow,
    className,
    style,
    behindGrid,
    hide = [],
    ...rest
  } = props

  if (('auto' === row || 'auto' === column) && solid) {
    throw Error("'row' and 'column' props must be explicitly defined when 'solid' is true")
  }

  const displayStyles = useMemo(() => {
    const hideValue = 'none'
    const showValue = undefined
    return {
      xs: hide === 'xs' || hide.includes('xs') ? hideValue : showValue,
      sm: hide === 'sm' || hide.includes('sm') ? hideValue : showValue,
      smd: hide === 'smd' || hide.includes('smd') ? hideValue : showValue,
      md: hide === 'md' || hide.includes('md') ? hideValue : showValue,
      lg: hide === 'lg' || hide.includes('lg') ? hideValue : showValue,
    }
  }, [hide])

  const processedRow = useMemo(() => processResponsiveValue(row), [row])
  const processedColumn = useMemo(() => processResponsiveValue(column), [column])

  return (
    <Component
      className={cn(styles.block, className)}
      data-grid-cell=""
      ref={ref}
      style={{
        ...generateResponsiveStyles('--grid-row', processResponsiveValue(processedRow, gridPositionToString)),
        ...generateResponsiveStyles('--grid-column', processResponsiveValue(processedColumn, gridPositionToString)),
        ...generateResponsiveStyles('--cell-rows', processResponsiveValue(processedRow, gridPositionToSpan)),
        ...generateResponsiveStyles('--cell-columns', processResponsiveValue(processedColumn, gridPositionToSpan)),
        ...generateResponsiveStyles('--block-display', displayStyles),
        ...(noPadding ? { padding: 0 } : {}),
        ...(behindGrid ? { zIndex: 0 } : {}),
        ...(overflow ? { overflow: 'visible' } : {}),
        ...style,
      }}
      {...rest}
    >
      {children}
    </Component>
  )
})

Cell.displayName = 'Grid.Cell'

function GridGuides({ rows, columns, hideGuides, dashedGuides, responsiveClipSpans }: GridProps & { responsiveClipSpans: any }) {
  const isUniform = useMemo(() => {
    return (
      rows.xs === rows.sm &&
      rows.sm === rows.smd &&
      rows.smd === rows.md &&
      rows.lg === rows.md &&
      columns.xs === columns.sm &&
      columns.sm === columns.smd &&
      columns.smd === columns.md &&
      columns.lg === columns.md &&
      areArraysEqual(responsiveClipSpans.xs, responsiveClipSpans.sm) &&
      areArraysEqual(responsiveClipSpans.sm, responsiveClipSpans.smd) &&
      areArraysEqual(responsiveClipSpans.smd, responsiveClipSpans.md) &&
      areArraysEqual(responsiveClipSpans.md, responsiveClipSpans.lg)
    )
  }, [rows, columns, responsiveClipSpans])

  if (isUniform) {
    return (
      <GridGuideSet
        clipSpans={responsiveClipSpans.sm}
        columns={columns.sm}
        dashedGuides={dashedGuides}
        hideGuides={hideGuides}
        rows={rows.sm}
      />
    )
  }

  return (
    <>
      <GridGuideSet className={styles.xsGuide} clipSpans={responsiveClipSpans.xs} columns={columns.xs} dashedGuides={dashedGuides} hideGuides={hideGuides} rows={rows.xs} />
      <GridGuideSet className={styles.smGuide} clipSpans={responsiveClipSpans.sm} columns={columns.sm} dashedGuides={dashedGuides} hideGuides={hideGuides} rows={rows.sm} />
      <GridGuideSet className={styles.smdGuide} clipSpans={responsiveClipSpans.smd} columns={columns.smd} dashedGuides={dashedGuides} hideGuides={hideGuides} rows={rows.smd} />
      <GridGuideSet className={styles.mdGuide} clipSpans={responsiveClipSpans.md} columns={columns.md} dashedGuides={dashedGuides} hideGuides={hideGuides} rows={rows.md} />
      <GridGuideSet className={styles.lgGuide} clipSpans={responsiveClipSpans.lg} columns={columns.lg} dashedGuides={dashedGuides} hideGuides={hideGuides} rows={rows.lg} />
    </>
  )
}

function GridGuideSet({ rows, columns, hideGuides, clipSpans, dashedGuides, className }: any) {
  const hideAll = typeof hideGuides === 'boolean' && hideGuides
  const hideColumns = hideAll || hideGuides === 'column'
  const hideRows = hideAll || hideGuides === 'row'

  if (hideAll) return null

  return (
    <div aria-hidden={true} className={styles.guides} data-grid-guides={true}>
      {Array.from({ length: rows * columns }, (_, index) => {
        const column = index % columns
        const row = Math.floor(index / columns)
        const hideRightBorder =
          column === columns - 1 ||
          hideColumns ||
          clipSpans.some((span: any) => span.column[0] <= column + 1 && span.column[1] > column + 2 && span.row[0] <= row + 1 && span.row[1] > row + 1)
        const hideBottomBorder =
          row === rows - 1 ||
          hideRows ||
          clipSpans.some((span: any) => span.column[0] <= column + 1 && span.column[1] > column + 1 && span.row[0] <= row + 1 && span.row[1] > row + 2)

        return (
          <div
            key={index}
            aria-hidden="true"
            className={cn(styles.guide, { [styles.dashedGuide]: dashedGuides }, className)}
            style={{
              '--x': column + 1,
              '--y': row + 1,
              borderRight: hideRightBorder ? 'none' : undefined,
              borderBottom: hideBottomBorder ? 'none' : undefined,
            }}
          />
        )
      })}
    </div>
  )
}
// Helper function to check if two arrays are equal
function areArraysEqual(a: any[], b: any[]): boolean {
  return a.length === b.length && a.every((value, index) => value === b[index])
}

// Placeholder for LazyHydrate component
const LazyHydrate: React.FC<{ whenVisible?: boolean; children: React.ReactNode }> = ({ children }) => <>{children}</>

const GridComponent = Object.assign(Grid, {
  System,
  Cell,
  FadeCell: ({ background = 'var(--ds-background-200)', ...props }: CellProps & { background?: string }) => {
    return (
      <Cell
        {...props}
        className={cn(styles.fadeCellRoot, props.className, {
          [styles.cellAlignTop]: props.align === 'top',
          [styles.cellAlignLeft]: props.align === 'left',
          [styles.cellAlignRight]: props.align === 'right',
          [styles.cellAlignBottom]: props.align === 'bottom',
        })}
        noPadding
        overflow
        style={{
          '--background': background,
          ...props.style,
        }}
      >
        <div className={styles.fadeCellContentWrapper}>
          <div className={styles.fadeCellContent}>{props.children}</div>
        </div>
      </Cell>
    )
  },
  Cross: ({ row, column, style, className, ...props }: { row: number | string; column: number | string; style?: React.CSSProperties; className?: string }) => {
    return (
      <div
        className={cn(styles.cross, className)}
        style={{
          ...style,
          '--cross-row': row,
          '--cross-column': column,
        }}
        {...props}
      >
        <div
          className={styles.crossLine}
          style={{
            width: 'var(--cross-half-size)',
            height: 'var(--cross-size)',
            borderRightWidth: 'var(--guide-width)',
            imageRendering: 'crisp-edges',
          }}
        />
        <div
          className={styles.crossLine}
          style={{
            width: 'var(--cross-size)',
            height: 'var(--cross-half-size)',
            borderBottomWidth: 'var(--guide-width)',
            imageRendering: 'crisp-edges',
          }}
        />
      </div>
    )
  },
  Circle: GridCircle,
  Divider: ({ children, hideGuides = true, className }: { children?: React.ReactNode; hideGuides?: boolean; className?: string }) => {
    return (
      <Grid
        as="div"
        className={cn(styles.divider, className)}
        columns={{
          sm: 2,
          md: 2,
          lg: 3,
        }}
        height={16}
        hideGuides={hideGuides}
        rows={1}
      >
        {children}
      </Grid>
    )
  },
  Gap: ({ columns, forGrid, dashedGuides, children, className, id }: { columns: ResponsiveValue<any>; forGrid?: 'below'; dashedGuides?: boolean; children?: React.ReactNode; className?: string; id?: string }) => {
    return (
      <Grid
        as="div"
        className={className}
        columns={columns}
        dashedGuides={dashedGuides}
        height="var(--grid-divider-gap)"
        id={id}
        noSystemBorder={forGrid === 'below'}
        rows={1}
      >
        {children}
      </Grid>
    )
  },
  Heading: ({ tune = 2, text, ...props }: { tune?: number; text?: string } & React.HTMLAttributes<HTMLHeadingElement>) => {
    const { children, style, className } = props
    if (typeof children !== 'string' && !text) {
      throw Error('Grid.Heading children must be a string')
    }

    const content = text || children
    const baseWidth = CHAR_WIDTHS.M
    let totalWidth = 0

    for (const char of content.toString()) {
      const charWidth = char in CHAR_WIDTHS ? CHAR_WIDTHS[char as keyof typeof CHAR_WIDTHS] : CHAR_WIDTHS.M
      totalWidth += charWidth / baseWidth
    }

    const normalizedCharacterCount = totalWidth / (40 + tune)
    const scaledSizeAdjustment = 0.3 * (1 - normalizedCharacterCount) + 1 * normalizedCharacterCount

    return (
      <h1
        {...props}
        className={cn(styles.heading, className)}
        style={{
          ...style,
          '--normalized-character-count': normalizedCharacterCount,
          '--scaled-size-adjustment': scaledSizeAdjustment,
        }}
      >
        {children}
      </h1>
    )
  },
})

export default GridComponent
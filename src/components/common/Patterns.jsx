import { createContext, useContext, useState } from 'react'
import { useFetch } from '../../hooks/useFetch'
import { Loader } from './UI'
const TabContext = createContext()
export function Tabs({ children }) {
  const [active, setActive] = useState(0)
  return <TabContext.Provider value={{ active, setActive }}>{children}</TabContext.Provider>
}
Tabs.List = function List({ children }) {
  return <div className="row">{children}</div>
}
Tabs.Tab = function Tab({ index, children }) {
  const { active, setActive } = useContext(TabContext)
  return (
    <button aria-pressed={active === index} onClick={() => setActive(index)}>
      {children}
    </button>
  )
}
Tabs.Panel = function Panel({ index, children }) {
  return useContext(TabContext).active === index ? children : null
}
const ToggleContext = createContext()
export function Toggle({ children }) {
  const [open, setOpen] = useState(false)
  return <ToggleContext.Provider value={{ open, setOpen }}>{children}</ToggleContext.Provider>
}
Toggle.Button = function Switch({ children }) {
  const { open, setOpen } = useContext(ToggleContext)
  return (
    <button aria-expanded={open} onClick={() => setOpen(!open)}>
      {children} {open ? '−' : '+'}
    </button>
  )
}
Toggle.Content = function Content({ children }) {
  return useContext(ToggleContext).open ? children : null
}
export function DataLoader({ url, children }) {
  const { data, loading, error, refetch } = useFetch(url)
  return children(data, loading, error, refetch)
}
export function withLoading(Component) {
  return function WithLoading({ loading, ...props }) {
    return loading ? <Loader /> : <Component {...props} />
  }
}
const AccordionContext = createContext()
const ItemContext = createContext()
export function Accordion({ children, multiple = false }) {
  const [open, setOpen] = useState([])
  function toggle(id) {
    if (open.includes(id)) setOpen(open.filter((x) => x !== id))
    else setOpen(multiple ? [...open, id] : [id])
  }
  return <AccordionContext.Provider value={{ open, toggle }}>{children}</AccordionContext.Provider>
}
Accordion.Item = function Item({ id, children }) {
  return (
    <ItemContext.Provider value={id}>
      <div className="line">{children}</div>
    </ItemContext.Provider>
  )
}
Accordion.Title = function Title({ children }) {
  const id = useContext(ItemContext)
  const { open, toggle } = useContext(AccordionContext)
  return (
    <button aria-expanded={open.includes(id)} onClick={() => toggle(id)}>
      {children} {open.includes(id) ? '−' : '+'}
    </button>
  )
}
Accordion.Content = function Content({ children }) {
  const id = useContext(ItemContext)
  return useContext(AccordionContext).open.includes(id) ? <p>{children}</p> : null
}

import './styles.scss'
export function LoadingPage(props: { isOpen: boolean }) {
  return (
    <>
      <div
        className={`tso pointer-events-none fixed left-0 top-0 z-[100] flex h-screen w-screen items-center justify-center ${
          !props.isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="lds-ring">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    </>
  )
}
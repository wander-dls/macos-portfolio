import { WindowControl } from "@components"

const Portfolio = () => {
  return (
    <>
        <div id="window-header">
            <WindowControl target="portfolio" />
            <h2>Portfolio</h2>
        </div>
        <div className="finder">
            <p>This is the portfolio window content.</p>
        </div>
    </>
  )
}
export default Portfolio
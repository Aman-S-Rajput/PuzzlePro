import * as React from "react"
import { graphql, Link } from "gatsby"
import { getBit, toggleBit, getCount } from "../templates/localStorage"

import Layout from "../components/layout"
import Seo from "../components/seo"
import * as styles from "../components/index.module.css"

function getTitle() {
  const puzzleDone = getCount()
  if (puzzleDone <= 5) return "Newbie"
  if (puzzleDone <= 10) return "Pupil"
  if (puzzleDone <= 20) return "Specialist"
  if (puzzleDone <= 30) return "Expert"
  if (puzzleDone <= 50) return "Candidate-Master"
  if (puzzleDone <= 70) return "Master"
  if (puzzleDone <= 100) return "International-Master"
  else return "Grandmaster"
}
const IndexPage = ({ data }) => {
  const puzzles = data.allMarkdownRemark.nodes.map(node => node.frontmatter)
  const counter = getCount()

  return (
    <Layout id="wrapper">
      <Seo title="Home" />

      <div className={styles.textCenter}>
        <div
          className="stylishpage"
          style={{ padding: "0px", marginBottom: "5px" }}
        >
          <div className="bord1" style={{ margin: "0px", padding: "0px" }}>
            <div className="bord2" style={{ margin: "0px", padding: "0px" }}>
              <div className="container" style={{}}>
                <div
                  style={{ padding: "0px", margin: "0px", textAlign: "center" }}
                >
                  <div
                    className="easymediumhard"
                    style={{
                      padding: "0px",
                      margin: "0px",
                      textAlign: "center",
                    }}
                  ></div>
                </div>
                <h3>
                  Total puzzles: {101} | Solved: {counter}
                </h3>
                <h3> Progress: {(counter / 1.01).toFixed(2)} %</h3>
                <h3>
                  Your Title : <span class={getTitle()}>{getTitle()}</span>
                </h3>
                <h2 style={{ textAlign: "center" }}>Select an Album</h2>
                <div
                  style={{ padding: "0px", margin: "0px", textAlign: "center" }}
                >
                  <span style={{ display: `inline-block` }}>
                    <Link
                      to="/puzzles/easy"
                      className="btn btn-greygreen btn-scalegrey activewhite smooth"
                    >
                      <img src="/images/easy.png" alt=" " /> <br />
                      Easy Puzzles
                    </Link>
                    <Link
                      to="/puzzles/medium"
                      className="btn btn-greyblue btn-scalegrey activewhite smooth"
                    >
                      <img src="/images/medium.png" alt=" " /> <br />
                      Medium Puzzles
                    </Link>
                    <Link
                      to="/puzzles/hard"
                      className="btn btn-greyred btn-scalegrey activewhite smooth"
                    >
                      <img src="/images/hard.png" alt=" " /> <br />
                      Hard Puzzles
                    </Link>
                  </span>
                  <span style={{ display: `inline-block` }}>
                    <Link
                      to="/puzzles/discrete"
                      className="btn btn-grey1 btn-scalegrey activewhite smooth"
                    >
                      <img src="/images/discrete.png" alt=" " /> <br />
                      Discrete Maths
                    </Link>
                    <Link
                      to="/puzzles/probability"
                      className="activewhite btn btn-grey2 btn-scalegrey smooth"
                    >
                      <img alt=" " src="/images/probability.png" /> <br />
                      Probability Puzzles
                    </Link>

                    <Link
                      to="/puzzles/strategy"
                      className="activewhite btn btn-grey3 btn-scalegrey smooth"
                    >
                      <img alt=" " src="/images/strategy.png" /> <br />
                      Strategy Puzzles
                    </Link>
                    <Link
                      to="/puzzles/general"
                      className="activewhite btn btn-grey4 btn-scalegrey smooth"
                    >
                      <img alt=" " src="/images/general.png" /> <br />
                      General Tricks
                    </Link>
                  </span>
                </div>
                <br />
                <br />
              </div>
            </div>
          </div>
        </div>

        <div className="stylishpage">
          {" "}
          <div className="bord1">
            <div className="bord2">
              <div className="container">
                <h2>All Puzzles</h2>
                {/* This section has all puzzles ordered from oldest to newest. This is the order I discovered them in. */}

                {puzzles.map(puzzle => (
                  <span key={puzzle.puzzleId}>
                    <Link
                      to={`/puzzles/${puzzle.puzzleId}`}
                      className={`btn btn-sm link-${puzzle.difficulty} ${
                        getBit(puzzle.puzzleId) ? "solved" : ""
                      } smooth`}
                    >
                      {puzzle.title}
                    </Link>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export const query = graphql`
  query {
    allMarkdownRemark(sort: { frontmatter: { puzzleId: ASC } }) {
      nodes {
        frontmatter {
          puzzleId
          difficulty
          category
          title
        }
      }
    }
  }
`

export default IndexPage

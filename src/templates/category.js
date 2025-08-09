import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/layout"
import { Helmet } from "react-helmet"
import { getBit } from "./localStorage"

export const query = graphql`
  query ($category: String) {
    allMarkdownRemark(
      sort: { frontmatter: { puzzleId: ASC } }
      filter: { frontmatter: { category: { eq: $category } } }
    ) {
      nodes {
        frontmatter {
          puzzleId
          title
          difficulty
          category
        }
      }
    }
  }
`

export default function Cateogry({ data, pageContext }) {
  const puzzles = data.allMarkdownRemark.nodes.map(node => node.frontmatter)
  const totalPuzzles = puzzles.length
  let count = 0
  for (let puzzle of puzzles) {
    if (getBit(puzzle.puzzleId)) count++
  }
  const { category } = pageContext
  const baseRoute = `/puzzles/${category}`

  return (
    <Layout>
      <Helmet>
        <link rel="icon" href="/favicon.gif" />
        <title>{category} Puzzles | PuzzlePro Puzzles</title>
      </Helmet>
      <h3>
        Total puzzles: {totalPuzzles} | Solved: {count}
      </h3>
      <h3>Progress: {((count * 100) / totalPuzzles).toFixed(2)} %</h3>
      <div className="stylishpage">
        <div className="bord1">
          <div className="bord2">
            <div className="container">
              {category && (
                <h2
                  style={{
                    textAlign: `center`,
                    marginTop: `1.5em`,
                    marginBottom: `1em`,
                  }}
                >
                  {category} puzzles
                </h2>
              )}

              {puzzles.map(puzzle => (
                <span key={puzzle.puzzleId}>
                  <Link
                    to={`${baseRoute}/${puzzle.puzzleId}`}
                    className={`btn btn-sm link-${puzzle.difficulty} ${
                      getBit(puzzle.puzzleId) ? "solved" : ""
                    } smooth`}
                  >
                    {puzzle.title}
                  </Link>
                </span>
              ))}

              <br />
              <br />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

import { gql } from '@apollo/client'

export const GET_COMPONENTS = gql`
  query GetComponents($category: String) {
    components(category: $category) {
      id
      name
      category
      description
    }
  }
`

export const ADD_COMPONENT = gql`
  mutation AddComponent(
    $name: String!
    $category: String!
    $description: String
  ) {
    addComponent(name: $name, category: $category, description: $description) {
      id
      name
      category
      description
    }
  }
`
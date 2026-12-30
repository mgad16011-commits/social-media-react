export interface AllCommentsType {
  _id: string
  content: string
  commentCreator: CommentCreator
  post: string
  image:string
  parentComment: any
  likes: any[]
  createdAt: string
  repliesCount: number
}

export interface CommentCreator {
  _id: string
  name: string
  username: string
  photo: string
}

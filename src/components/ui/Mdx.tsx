import { MDXContent } from '@content-collections/mdx/react'

export function Mdx({ code }: { code: string }) {
  return (
    <div className="prose">
      <MDXContent code={code} />
    </div>
  )
}

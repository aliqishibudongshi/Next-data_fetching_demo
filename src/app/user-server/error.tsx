"use client"   // error.tsx 一定是client组件
export default function ErrorPage({ error }: { error: Error }) {
    return (
        <div>{error.message}</div>
    )
}

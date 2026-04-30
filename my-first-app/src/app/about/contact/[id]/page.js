
export default async function MyPage({ params }) {
    console.log("MyPage params:", params);
    const { id } = await params;


    return (
        <div>
            <h1> Hello MyPage {id} </h1>
        </div>
    )
}
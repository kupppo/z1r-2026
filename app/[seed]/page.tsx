const Page = async ({ params }: { params: { seed: string } }) => {
  const { seed } = await params;
  return (
    <div>Seed: {seed}</div>
  )
}

export default Page;
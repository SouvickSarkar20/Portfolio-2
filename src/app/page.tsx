import Banner from "@/components/PageComponent/Banner"
import IndexPage from "@/components/homeScreen/IndexPage"
import MainScreen from "@/layout/MainScreen"
import { resolveLocalAssets } from "@/utils/assets"

export const dynamic = "force-dynamic"

const Home = () => {
  const assets = resolveLocalAssets()

  return (
    <MainScreen>
      <Banner />
      <IndexPage assets={assets} />
    </MainScreen>
  )
}

export default Home

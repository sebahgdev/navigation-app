import { Link } from 'expo-router'
import { SafeAreaView, Text, View } from 'react-native'

const App = () => {
  return (


    <SafeAreaView>
    <View className="mt-6 mx-2.5">
      <Text className='text-3xl' style={{ fontFamily: 'WorkSans-Black'}}>Hola mundo</Text>
      <Text className='text-2xl text-primary font-work-medium'>Hola mundo</Text>
      <Text className='text-3xl text-secondary-200 font-work-light'>Hola mundo</Text>


    <Link href="/products">Productos</Link>

    </View>
    </SafeAreaView>
  )
}

export default App
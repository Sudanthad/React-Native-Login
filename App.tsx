
import { Icon } from '@rneui/base';
import React, { JSX } from 'react';
import { Image, StatusBar, StyleSheet, Text, TextInput, useColorScheme, View } from 'react-native';
import Loginscreen from './pages/layout/Loginscreen';
import Signup from './pages/layout/Signup';
import { NavigationContainer } from '@react-navigation/native';
import Appnavigation from './pages/navigation/Appnavigation';
import 'react-native-gesture-handler';



function App(): JSX.Element {
  return (
    <View style={sty.container}>
  <Appnavigation/>
       
        {/* <Loginscreen />
        <Signup /> */}
      {/* <Appnavigation /> */}
      {/* <Loginscreen/> */}
      {/* <Signup/> */}
    </View>
  );
}
const sty = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
});
export default App;
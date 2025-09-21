import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../layout/Loginscreen';
import Signup from '../layout/Signup';
import Homepage from '../layout/Homepage';
import { RootStackParamList } from '../layout/Loginscreen';

const Stack = createStackNavigator<RootStackParamList>();

const Appnavigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={Signup} />
        <Stack.Screen name="Homepage" component={Homepage} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Appnavigation;

const styles = StyleSheet.create({});

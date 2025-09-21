import { Icon } from '@rneui/base';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Loginscreen from './Loginscreen';


function Loginfield(p:any) {
    const stack = p.stack;
  return (
    <View>
      <View
        style={{
          backgroundColor: '#257554',
          borderRadius: 40,
          height: 60,
          justifyContent: 'center',
          paddingLeft: 20,
          marginHorizontal: 40,
          marginTop: 40,
        }}
      >
        <TextInput
          placeholder="Name"
          placeholderTextColor={'white'}
          style={{ color: 'white', fontSize: 20 }}
        ></TextInput>
      </View>
      <View
        style={{
          backgroundColor: '#257554',
          borderRadius: 40,
          height: 60,
          justifyContent: 'center',
          paddingLeft: 20,
          marginHorizontal: 40,
          marginTop: 40,
        }}
      >
        <TextInput
          placeholder="Your Email"
          placeholderTextColor={'white'}
          style={{ color: 'white', fontSize: 20 }}
        ></TextInput>
      </View>

      <View
        style={{
          backgroundColor: '#257554',
          borderRadius: 40,
          height: 60,
          justifyContent: 'center',
          paddingLeft: 20,
          marginHorizontal: 40,
          marginTop: 40,
        }}
      >
        <TextInput
          placeholder="Enter Yor Password"
          placeholderTextColor={'white'}
          secureTextEntry={true}
          style={{ color: 'white', fontSize: 20 }}
        ></TextInput>
      </View>
    </View>
  );
}
function SigninButton() {
  return (
    <View style={{ flexDirection: 'row', marginTop: 20 }}>
      <View
        style={{
          height: 70,
          flex: 1,
          justifyContent: 'center',
        }}
      >
        <Text
          style={{
            color: '#ec633d',
            fontSize: 35,

            marginLeft: 90,
            fontWeight: 900,
          }}
        >
          Sign Up
        </Text>
      </View>
      <View
        style={{
          height: 70,
          flex: 1,
          justifyContent: 'center',
          alignItems: 'flex-end',
        }}
      >
        <View
          style={{
            width: 50,
            height: 50,
            backgroundColor: '#008cc1',
            marginRight: 190,
            borderRadius: 40,
            justifyContent: 'center',
          }}
        >
          <Icon
            name="arrow-forward"
            type="ionicon"
            color={'#fff'}
            size={40}
          ></Icon>
        </View>
      </View>
    </View>
  );
}
function Signupsettion(p:any) {
    const stack = p.stack;

function gotosignin() {
  stack.navigate('Login');
}

  return (
    <View style={{ flexDirection: 'row', marginTop: 50 }}>
      <TouchableOpacity onPress={gotosignin}>
        <View
          style={{
            backgroundColor: '#008cc1',
            borderRadius: 30,
            flex: 0.5,
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              color: '#fff',
              fontSize: 25,
              paddingLeft: 40,
              fontWeight: 900,
            }}
          >
            Sign In
          </Text>
        </View>
      </TouchableOpacity>
      <View
        style={{
          height: 100,
          width: 100,
          flex: 1,
        }}
      ></View>
    </View>
  );
}
const Signup = (props:any) => {
        const stack = props.navigation;
  return (
    <View style={sty.container}>
      <Image
        style={{ width: '100%', height: '100%', position: 'absolute' }}
        source={require('../../assets/img/loginBackground.jpg')}
        resizeMode="cover"
      ></Image>
      <Text
        style={{
          fontSize: 60,
          fontWeight: 900,
          marginTop: 180,
          marginLeft: 80,
          color: '#ec633d',
        }}
      >
        {'Create\nAccount'}
      </Text>

      <Loginfield stack={stack} />
      <SigninButton />
      <Signupsettion stack={stack} />
    </View>
  );
};
const sty = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
});
export default Signup;

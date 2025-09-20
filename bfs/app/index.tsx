import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { THEME } from '@/lib/theme';
import { Link, Stack } from 'expo-router';
import { MoonStarIcon, StarIcon, SunIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { Image, type ImageStyle, View } from 'react-native';

const LOGO = {
  light: require('@/assets/images/react-native-reusables-light.png'),
  dark: require('@/assets/images/react-native-reusables-dark.png'),
};

const SCREEN_OPTIONS = {
  light: {
    title: 'React Native Reusables',
    headerTransparent: true,
    headerShadowVisible: true,
    headerStyle: { backgroundColor: THEME.light.background },
    headerRight: () => <ThemeToggle />,
  },
  dark: {
    title: 'React Native Reusables',
    headerTransparent: true,
    headerShadowVisible: true,
    headerStyle: { backgroundColor: THEME.dark.background },
    headerRight: () => <ThemeToggle />,
  },
};

const IMAGE_STYLE: ImageStyle = {
  height: 76,
  width: 76,
};

interface resource {
  name: string;
  quantity: number;
  speedMultiplier: number;
}

interface workForce {
  name: string,
  quantity: number,
  resource: string,
}

interface user {
  name: string;
  employees: workForce[];
  resources: resource[];
}

const data: user =
  {
    name: 'John',
    employees: [
      { name: 'Lumberjack', quantity: 0, resource: 'Wood' },
      { name: 'Miner', quantity: 0, resource: 'Stone' },
    ],
    resources: [
      { name: 'Wood', quantity: 0, speedMultiplier: 1 },
      { name: 'Stone', quantity: 0, speedMultiplier: 1 },
    ],
  }


export default function Screen() {
  const [user, setUser] = React.useState(data);
  const { colorScheme } = useColorScheme();

  React.useEffect(() => {
    setTimeout(() => {
  console.log("chopping wood");
}, 1 * user.resources[0].speedMultiplier);
  setUser({
    ...user,
    resources: user.resources.map(res => 
      res.name === "Wood"
        ? { ...res, quantity: res.quantity + 1 } // update existing
        : res // leave others untouched
    ),
  });
  }, [user]);

  const handleClickResourceClick = (name: string) => {
    setUser({
      ...user,
      resources: user.resources.map(res => 
        res.name === name
          ? { ...res, quantity: res.quantity + 1 } // update existing
          : res // leave others untouched
      ),
    })
  };



const handlePurchase = (employeeType: string, resourceType: string) => {
  // update employee quantity
  setUser({
    ...user,
    employees: user.employees.map(emp => 
      emp.name === employeeType 
        ? { ...emp, quantity: emp.quantity + 1 } // update existing
        : emp // leave others untouched
    ),
  });
  // update resource speed multiplier
  setUser({
    ...user,
    resources: user.resources.map(res => 
      res.name === resourceType 
        ? { ...res, speedMultiplier: res.speedMultiplier - .1 } // update existing
        : res // leave others untouched
    ),
  });
};

  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS[colorScheme ?? 'light']} />
      <View className="flex-1 items-center justify-center gap-8 p-4">
        <Text>You have {user.resources[0].quantity} wood and {user.resources[1].quantity} stone</Text>
        <Button onPress={() => handleClickResourceClick('Wood')}>
          <Text>Chop wood</Text>
        </Button>
        <View>
          <Button onPress={() => handlePurchase('Lumberjack', "Wood")} disabled={user.resources[0].quantity < 1}>
            <View className="flex-row items-center gap-2">
              <Text>Hire lumberjack {user.employees[0].quantity}</Text>
            </View>
          </Button>
        </View>
      </View>
    </>
  );
}

const THEME_ICONS = {
  light: SunIcon,
  dark: MoonStarIcon,
};

function ThemeToggle() {
  const { colorScheme, toggleColorScheme } = useColorScheme();

  return (
    <Button
      onPressIn={toggleColorScheme}
      size="icon"
      variant="ghost"
      className="rounded-full web:mx-4">
      <Icon as={THEME_ICONS[colorScheme ?? 'light']} className="size-5" />
    </Button>
  );
}

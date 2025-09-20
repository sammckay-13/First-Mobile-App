import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { THEME } from '@/lib/theme';
import { Stack } from 'expo-router';
import { MoonStarIcon, SunIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { View } from 'react-native';

// Types
interface Resource {
  quantity: number;
  speedMultiplier: number;
}

interface WorkForce {
  quantity: number;
  resource: string;
  price: number;
}

interface User {
  name: string;
  employees: Record<string, WorkForce>;
  resources: Record<string, Resource>;
}

// Initial data
const initialUser: User = {
  name: 'John',
  employees: {
    Lumberjack: { quantity: 0, resource: 'Wood', price: 10 },
    Miner: { quantity: 0, resource: 'Stone', price: 20 },
  },
  resources: {
    Wood: { quantity: 0, speedMultiplier: 1 },
    Stone: { quantity: 0, speedMultiplier: 1 },
  },
};

// Screen component
export default function Screen() {
  const [user, setUser] = React.useState<User>(initialUser);
  const { colorScheme } = useColorScheme();

  // Dynamic worker actions
  React.useEffect(() => {
    const timeouts: NodeJS.Timeout[] = [];

    Object.entries(user.employees).forEach(([empName, emp]) => {
      if (emp.quantity > 0) {
        const resName = emp.resource;
        const timeout = setTimeout(() => {
          setUser(prev => ({
            ...prev,
            resources: {
              ...prev.resources,
              [resName]: {
                ...prev.resources[resName],
                quantity: prev.resources[resName].quantity + emp.quantity, // scale by number of workers
              },
            },
          }));
        }, 6000 * user.resources[resName].speedMultiplier);
        timeouts.push(timeout);
      }
    });

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, [user]);

  // Increment resource manually
  const handleClickResourceClick = (name: string) => {
    setUser(prev => ({
      ...prev,
      resources: {
        ...prev.resources,
        [name]: {
          ...prev.resources[name],
          quantity: prev.resources[name].quantity + 1,
        },
      },
    }));
  };

  // Hire employee dynamically
  const handleHire = (employeeType: string) => {
    const resourceType = user.employees[employeeType].resource;
    setUser(prev => ({
      ...prev,
      employees: {
        ...prev.employees,
        [employeeType]: {
          ...prev.employees[employeeType],
          quantity: prev.employees[employeeType].quantity + 1,
        },
      },
      resources: {
        ...prev.resources,
        [resourceType]: {
          ...prev.resources[resourceType],
          speedMultiplier:
            prev.resources[resourceType].speedMultiplier - 0.01,
          quantity: prev.resources[resourceType].quantity - prev.employees[employeeType].price,
        },
      },
    }));
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: 'React Native Reusables',
          headerTransparent: true,
          headerShadowVisible: true,
          headerStyle: {
            backgroundColor:
              colorScheme === 'dark'
                ? THEME.dark.background
                : THEME.light.background,
          },
        }}
      />
      <View className="flex-1 items-center justify-center gap-4 p-4">
        {/* Dynamic Resource Display */}
        {Object.entries(user.resources).map(([name, res]) => (
          <Text key={name}>
            {name}: {res.quantity}
          </Text>
        ))}

        {/* Resource Buttons */}
        {Object.keys(user.resources).map(name => (
          <Button key={name} onPress={() => handleClickResourceClick(name)}>
            <Text>Collect {name}</Text>
          </Button>
        ))}

        {/* Hire Buttons */}
        {Object.entries(user.employees).map(([empName, emp]) => (
          <>
          <Button
            key={empName}
            onPress={() => handleHire(empName)}
            disabled={user.resources[emp.resource].quantity < emp.price}
            >
            <Text>
              Hire {empName} ({emp.quantity}) - Cost: {emp.price}{' '}
              {emp.resource}
            </Text>
          </Button>
            <View className='bg-slate-400 w-full h-2 rounded-full'>
              </View>
            </>
        ))}
      </View>
    </>
  );
}

// Theme toggle
const THEME_ICONS = { light: SunIcon, dark: MoonStarIcon };

function ThemeToggle() {
  const { colorScheme, toggleColorScheme } = useColorScheme();
  return (
    <Button
      onPressIn={toggleColorScheme}
      size="icon"
      variant="ghost"
      className="rounded-full web:mx-4"
    >
      <Icon as={THEME_ICONS[colorScheme ?? 'light']} className="size-5" />
    </Button>
  );
}

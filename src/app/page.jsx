import Button from "@/components/molecules/Button";
import Icon from "@/components/atoms/Icon";
import Counter from "@/components/Counter";
import Number from "@/components/Number";

export default function Home() {



  const buttons = [1, 4, 10, 15, 20, 30, 45, 60, 75, 100];

  for (let i = 0; i < 10000; i++) {
    console.log(i)
  }

  console.log('Home Component Rendered')




  return (
    <div className="p-8">

      <h1 className="text-5xl">React Hooks</h1>

      <Counter />

      <Number />

      <Icon iconName={'trash'} color={'red'} />
      <Icon iconName={'user'} />
      <Icon iconName={'xyz'} />


      <Button title='Click to accept' color='bg-green-600'>OK</Button>
      
      <Button title='Click to delete' color='bg-red-600' iconName={'trash'}>OK</Button>


    </div>
  )
}



import ChooseUs from '@/components/ChooseUs';
import GetInTouch from '@/components/GetInTouch';
import Welcome from '@/components/Welcome';
import BookNow from '@/components/BookNow';

async function Home() {
  return (
     <main className='min-h-screen'>
      <div>
        <Welcome />
      </div>

      <div>
        <ChooseUs />
      </div>

      <div>
        <BookNow/>
      </div>

      <div>
        <GetInTouch />
      </div>
      
    </main>
    );
  }

export default Home;
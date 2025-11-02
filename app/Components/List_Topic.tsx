import Image from 'next/image'
import { TrendingTopics } from '../actions/useActionGet'
import { TrendingTopicsResponse } from '../types/TopicTypes'

export default async function ListTopic() {
  const response: TrendingTopicsResponse = await TrendingTopics()

  return (
    <div className='mt-10 xs:p-4 space-y-4 xl:w-1/3 mx-auto'>
      <h1 className='text-2xl font-bold'>토픽</h1>
      {response.data.map((topic) => (
        topic.articles[0]?.image_url && (
          <div
            key={topic.id}
            className='
              flex
              flex-col
              bg-white
              p-4
              rounded-xl
              border
              border-gray-300
          '>
            <div className='flex justify-between space-x-12'>
              <h1 className='lg:text-base'>{topic.title}</h1>
              <Image
                src={topic.articles[0]?.image_url}
                alt={topic.articles[0]?.title}
                width={120}
                height={120}
                className='
                  rounded-lg
                  border
                  border-gray-200
                '/>
            </div>
          </div>
        )
      ))}
    </div>
  )
}

import { Card, CardContent } from '@/components/ui/card'
import T, { Tx } from '@/components/i18n/t'

import { COMMUNITY } from '@/components/home/experience/experience'

// Blok ringkas "Acara & komunitas" di bawah timeline pengalaman kerja.
const CommunityHighlights = () => {
  return (
    <div className='space-y-5'>
      <div className='flex items-baseline justify-between gap-4'>
        <h3 className='text-lg font-semibold sm:text-xl'>
          <T id='Acara & komunitas' en='Events & community' />
        </h3>
        <p className='text-muted-foreground text-sm'>
          <T id='Di luar pekerjaan utama' en='Outside the main role' />
        </p>
      </div>

      <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
        {COMMUNITY.map(item => (
          <Card
            key={item.initials}
            className='ring-border rounded-[20px] bg-(--background-darker) shadow-none ring-1'
          >
            <CardContent className='space-y-3 py-1'>
              <div className='flex items-center gap-3'>
                <div
                  className='bg-accent/10 text-accent flex size-11 shrink-0 items-center justify-center rounded-md text-sm font-semibold'
                  aria-hidden='true'
                >
                  {item.initials}
                </div>
                <div className='min-w-0'>
                  <p className='text-muted-foreground text-xs font-medium tracking-wide uppercase'>
                    <Tx text={item.year} />
                  </p>
                  <p className='truncate text-sm font-medium'>
                    <Tx text={item.title} />
                  </p>
                </div>
              </div>
              <p className='text-foreground text-base font-medium'>
                <Tx text={item.role} />
              </p>
              <p className='text-muted-foreground text-sm'>
                <Tx text={item.detail} />
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default CommunityHighlights

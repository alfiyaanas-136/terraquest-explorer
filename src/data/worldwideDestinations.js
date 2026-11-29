import nepalDestinationImage from '../assets/destinations/nepal.png';
import switzerlandDestinationImage from '../assets/destinations/switzerland.png';
import maldivesDestinationImage from '../assets/destinations/maldives.png';
import baliDestinationImage from '../assets/destinations/bali.png';
import kenyaDestinationImage from '../assets/destinations/kenya.png';
import southAfricaDestinationImage from '../assets/destinations/south-africa.png';
import icelandDestinationImage from '../assets/destinations/iceland.png';
import norwayDestinationImage from '../assets/destinations/norway.png';
import finlandDestinationImage from '../assets/destinations/finland.png';
import japanDestinationImage from '../assets/destinations/japan.png';
import newZealandDestinationImage from '../assets/destinations/new-zealand.png';
import costaRicaDestinationImage from '../assets/destinations/costa-rica.png';
import italyDestinationImage from '../assets/destinations/italy.png';
import japanCultureDestinationImage from '../assets/destinations/japan-culture.png';

const worldwideDestinations = [
    {
        id: 'nepal',
        name: 'Nepal',
        category: 'Adventure',
        image: nepalDestinationImage,
        description:
            'Discover the breathtaking Himalayan mountains, exciting adventures and beautiful landscapes of Nepal.',
        packages: [
            {
                id: 'nepal-adventure-1',
                name: 'Nepal Adventure Escape',
                duration: '5 Days / 4 Nights',
                price: '₹24,999',
                description:
                    'Explore Kathmandu, experience mountain adventures and discover the natural beauty of Nepal.',
            },
            {
                id: 'nepal-adventure-2',
                name: 'Himalayan Discovery Tour',
                duration: '7 Days / 6 Nights',
                price: '₹34,999',
                description:
                    'Enjoy scenic Himalayan views, cultural experiences and unforgettable mountain journeys.',
            },
            {
                id: 'nepal-adventure-3',
                name: 'Nepal Nature & Adventure Tour',
                duration: '8 Days / 7 Nights',
                price: '₹42,999',
                description:
                    'Experience Nepal through scenic mountain landscapes, nature exploration and exciting outdoor activities.',
            },
        ],
    },
    {
        id: 'switzerland',
        name: 'Switzerland',
        category: 'Mountains',
        image: switzerlandDestinationImage,
        description:
            'Experience spectacular Alpine scenery, charming villages and beautiful mountain destinations.',
        packages: [
            {
                id: 'switzerland-1',
                name: 'Swiss Alpine Escape',
                duration: '6 Days / 5 Nights',
                price: '₹89,999',
                description:
                    'Discover the Swiss Alps, scenic mountain towns and breathtaking landscapes.',
            },
            {
                id: 'switzerland-2',
                name: 'Switzerland Highlights',
                duration: '8 Days / 7 Nights',
                price: '₹1,19,999',
                description:
                    'Explore Switzerland through beautiful cities, mountain excursions and scenic train journeys.',
            },
            {
                id: 'switzerland-3',
                name: 'Swiss Mountain Explorer',
                duration: '9 Days / 8 Nights',
                price: '₹1,39,999',
                description:
                    'Discover beautiful Alpine villages, spectacular mountain scenery and unforgettable Swiss experiences.',
            },
        ],
    },
    {
        id: 'maldives',
        name: 'Maldives',
        category: 'Beaches',
        image: maldivesDestinationImage,
        description:
            'Discover crystal-clear waters, tropical islands, white sandy beaches and beautiful oceanfront resorts.',
        packages: [
            {
                id: 'maldives-1',
                name: 'Maldives Tropical Escape',
                duration: '4 Days / 3 Nights',
                price: '₹39,999',
                description:
                    'Enjoy beautiful beaches, turquoise lagoons and a relaxing island holiday.',
            },
            {
                id: 'maldives-2',
                name: 'Maldives Luxury Retreat',
                duration: '5 Days / 4 Nights',
                price: '₹54,999',
                description:
                    'Experience a relaxing tropical getaway with beautiful island scenery and resort experiences.',
            },
            {
                id: 'maldives-3',
                name: 'Maldives Island Explorer',
                duration: '6 Days / 5 Nights',
                price: '₹69,999',
                description:
                    'Explore tropical islands, enjoy ocean activities and discover the beauty of the Maldives.',
            },
        ],
    },
    {
        id: 'bali',
        name: 'Bali',
        category: 'Beaches',
        image: baliDestinationImage,
        description:
            'Explore Bali’s beautiful beaches, tropical landscapes, ancient temples and vibrant island culture.',
        packages: [
            {
                id: 'bali-1',
                name: 'Bali Tropical Getaway',
                duration: '5 Days / 4 Nights',
                price: '₹44,999',
                description:
                    'Enjoy tropical beaches, scenic landscapes and relaxing island experiences.',
            },
            {
                id: 'bali-2',
                name: 'Bali Adventure & Culture',
                duration: '6 Days / 5 Nights',
                price: '₹59,999',
                description:
                    'Discover beautiful temples, traditional villages and exciting island adventures.',
            },
            {
                id: 'bali-3',
                name: 'Bali Luxury Holiday',
                duration: '7 Days / 6 Nights',
                price: '₹74,999',
                description:
                    'Experience Bali’s stunning landscapes, premium stays and unforgettable island attractions.',
            },
        ],
    },
    {
        id: 'kenya',
        name: 'Kenya',
        category: 'Wildlife',
        image: kenyaDestinationImage,
        description:
            'Discover Kenya’s incredible wildlife, vast savannahs, national parks and unforgettable safari experiences.',
        packages: [
            {
                id: 'kenya-1',
                name: 'Kenya Wildlife Safari',
                duration: '5 Days / 4 Nights',
                price: '₹79,999',
                description:
                    'Explore Kenya’s famous wildlife reserves and experience exciting African safari adventures.',
            },
            {
                id: 'kenya-2',
                name: 'Masai Mara Explorer',
                duration: '6 Days / 5 Nights',
                price: '₹94,999',
                description:
                    'Discover the beautiful landscapes and extraordinary wildlife of the Masai Mara.',
            },
            {
                id: 'kenya-3',
                name: 'Kenya Grand Safari',
                duration: '8 Days / 7 Nights',
                price: '₹1,19,999',
                description:
                    'Experience Kenya’s iconic national parks, wildlife encounters and scenic safari journeys.',
            },
        ],
    },
    {
        id: 'south-africa',
        name: 'South Africa',
        category: 'Wildlife',
        image: southAfricaDestinationImage,
        description:
            'Explore South Africa’s magnificent wildlife, iconic safari parks, dramatic landscapes and natural beauty.',
        packages: [
            {
                id: 'south-africa-1',
                name: 'South Africa Safari Escape',
                duration: '6 Days / 5 Nights',
                price: '₹89,999',
                description:
                    'Discover famous safari destinations and enjoy unforgettable wildlife experiences.',
            },
            {
                id: 'south-africa-2',
                name: 'Kruger National Park Adventure',
                duration: '7 Days / 6 Nights',
                price: '₹1,09,999',
                description:
                    'Explore Kruger National Park and experience the incredible diversity of African wildlife.',
            },
            {
                id: 'south-africa-3',
                name: 'South Africa Grand Explorer',
                duration: '9 Days / 8 Nights',
                price: '₹1,39,999',
                description:
                    'Combine wildlife safaris, beautiful landscapes and exciting South African experiences.',
            },
        ],
    },
    {
        id: 'iceland',
        name: 'Iceland',
        category: 'Northern Lights',
        image: icelandDestinationImage,
        description:
            'Witness the magical Northern Lights, dramatic glaciers, volcanic landscapes and breathtaking natural wonders of Iceland.',
        packages: [
            {
                id: 'iceland-1',
                name: 'Iceland Northern Lights Escape',
                duration: '5 Days / 4 Nights',
                price: '₹99,999',
                description:
                    'Discover Iceland’s beautiful landscapes and experience the magic of the Aurora Borealis.',
            },
            {
                id: 'iceland-2',
                name: 'Iceland Winter Explorer',
                duration: '7 Days / 6 Nights',
                price: '₹1,29,999',
                description:
                    'Explore glaciers, waterfalls, ice caves and scenic winter destinations.',
            },
            {
                id: 'iceland-3',
                name: 'Iceland Grand Adventure',
                duration: '9 Days / 8 Nights',
                price: '₹1,59,999',
                description:
                    'Experience Iceland’s spectacular natural attractions and unforgettable Northern Lights adventures.',
            },
        ],
    },
    {
        id: 'norway',
        name: 'Norway',
        category: 'Northern Lights',
        image: norwayDestinationImage,
        description:
            'Discover Norway’s spectacular fjords, Arctic landscapes, charming coastal villages and magical Northern Lights.',
        packages: [
            {
                id: 'norway-1',
                name: 'Norway Aurora Escape',
                duration: '5 Days / 4 Nights',
                price: '₹1,09,999',
                description:
                    'Experience the Arctic atmosphere and discover beautiful locations for Northern Lights viewing.',
            },
            {
                id: 'norway-2',
                name: 'Norway Arctic Adventure',
                duration: '7 Days / 6 Nights',
                price: '₹1,39,999',
                description:
                    'Explore snowy landscapes, scenic fjords and unforgettable Arctic destinations.',
            },
            {
                id: 'norway-3',
                name: 'Norway Grand Explorer',
                duration: '9 Days / 8 Nights',
                price: '₹1,69,999',
                description:
                    'Discover Norway’s beautiful cities, dramatic fjords and breathtaking Arctic scenery.',
            },
        ],
    },
    {
        id: 'finland',
        name: 'Finland',
        category: 'Snowy Countries',
        image: finlandDestinationImage,
        description:
            'Experience Finland’s snowy forests, frozen lakes, cosy winter villages and magical Arctic landscapes.',
        packages: [
            {
                id: 'finland-1',
                name: 'Finland Winter Escape',
                duration: '5 Days / 4 Nights',
                price: '₹1,09,999',
                description:
                    'Enjoy snowy landscapes, winter activities and the peaceful beauty of Finnish Lapland.',
            },
            {
                id: 'finland-2',
                name: 'Lapland Snow Adventure',
                duration: '7 Days / 6 Nights',
                price: '₹1,39,999',
                description:
                    'Discover Lapland’s winter attractions, Arctic experiences and beautiful snow-covered scenery.',
            },
            {
                id: 'finland-3',
                name: 'Finland Arctic Explorer',
                duration: '9 Days / 8 Nights',
                price: '₹1,69,999',
                description:
                    'Explore Finland’s Arctic region through winter adventures and unforgettable northern landscapes.',
            },
        ],
    },
    {
        id: 'japan',
        name: 'Japan',
        category: 'Snowy Countries',
        image: japanDestinationImage,
        description:
            'Discover Japan’s beautiful winter landscapes, snow-covered mountains, traditional villages and unforgettable seasonal experiences.',
        packages: [
            {
                id: 'japan-1',
                name: 'Japan Winter Escape',
                duration: '6 Days / 5 Nights',
                price: '₹89,999',
                description:
                    'Explore Japan’s winter beauty, scenic mountain towns and charming snowy destinations.',
            },
            {
                id: 'japan-2',
                name: 'Japan Snow Adventure',
                duration: '7 Days / 6 Nights',
                price: '₹1,19,999',
                description:
                    'Experience snowy landscapes, winter activities and traditional Japanese culture.',
            },
            {
                id: 'japan-3',
                name: 'Japan Winter Explorer',
                duration: '9 Days / 8 Nights',
                price: '₹1,49,999',
                description:
                    'Discover Japan’s winter destinations, beautiful landscapes and memorable cultural experiences.',
            },
        ],
    },
    {
        id: 'new-zealand',
        name: 'New Zealand',
        category: 'Nature',
        image: newZealandDestinationImage,
        description:
            'Discover New Zealand’s breathtaking mountains, turquoise lakes, lush forests and spectacular natural landscapes.',
        packages: [
            {
                id: 'new-zealand-1',
                name: 'New Zealand Nature Escape',
                duration: '6 Days / 5 Nights',
                price: '₹1,19,999',
                description:
                    'Explore beautiful lakes, green valleys and scenic natural attractions.',
            },
            {
                id: 'new-zealand-2',
                name: 'New Zealand Adventure Explorer',
                duration: '8 Days / 7 Nights',
                price: '₹1,49,999',
                description:
                    'Discover mountain landscapes, exciting outdoor activities and unforgettable scenery.',
            },
            {
                id: 'new-zealand-3',
                name: 'New Zealand Grand Tour',
                duration: '10 Days / 9 Nights',
                price: '₹1,89,999',
                description:
                    'Experience New Zealand’s iconic natural wonders, scenic destinations and beautiful landscapes.',
            },
        ],
    },
    {
        id: 'costa-rica',
        name: 'Costa Rica',
        category: 'Nature',
        image: costaRicaDestinationImage,
        description:
            'Explore Costa Rica’s tropical rainforests, stunning waterfalls, rich biodiversity and beautiful natural landscapes.',
        packages: [
            {
                id: 'costa-rica-1',
                name: 'Costa Rica Nature Escape',
                duration: '6 Days / 5 Nights',
                price: '₹1,09,999',
                description:
                    'Discover tropical forests, beautiful waterfalls and incredible natural scenery.',
            },
            {
                id: 'costa-rica-2',
                name: 'Costa Rica Wildlife Explorer',
                duration: '8 Days / 7 Nights',
                price: '₹1,39,999',
                description:
                    'Experience rainforest adventures and discover Costa Rica’s remarkable biodiversity.',
            },
            {
                id: 'costa-rica-3',
                name: 'Costa Rica Grand Adventure',
                duration: '10 Days / 9 Nights',
                price: '₹1,69,999',
                description:
                    'Explore tropical landscapes, national parks and unforgettable outdoor experiences.',
            },
        ],
    },
    {
        id: 'italy',
        name: 'Italy',
        category: 'Culture',
        image: italyDestinationImage,
        description:
            'Discover Italy’s rich history, magnificent architecture, ancient landmarks, art and unforgettable cultural experiences.',
        packages: [
            {
                id: 'italy-1',
                name: 'Italy Cultural Escape',
                duration: '6 Days / 5 Nights',
                price: '₹99,999',
                description:
                    'Explore historic cities, beautiful architecture and Italy’s fascinating cultural heritage.',
            },
            {
                id: 'italy-2',
                name: 'Italian Heritage Explorer',
                duration: '8 Days / 7 Nights',
                price: '₹1,29,999',
                description:
                    'Discover Rome, Florence and Venice through history, art and traditional Italian experiences.',
            },
            {
                id: 'italy-3',
                name: 'Italy Grand Discovery',
                duration: '10 Days / 9 Nights',
                price: '₹1,69,999',
                description:
                    'Experience Italy’s iconic landmarks, historic towns, art and beautiful cultural destinations.',
            },
        ],
    },
    {
        id: 'japan-culture',
        name: 'Japan',
        category: 'Culture',
        image: japanCultureDestinationImage,
        description:
            'Experience Japan’s fascinating traditions, historic temples, beautiful gardens, ancient heritage and vibrant modern culture.',
        packages: [
            {
                id: 'japan-culture-1',
                name: 'Japan Cultural Escape',
                duration: '6 Days / 5 Nights',
                price: '₹94,999',
                description:
                    'Discover traditional temples, historic streets and the unique culture of Japan.',
            },
            {
                id: 'japan-culture-2',
                name: 'Japan Heritage Explorer',
                duration: '8 Days / 7 Nights',
                price: '₹1,29,999',
                description:
                    'Explore Tokyo, Kyoto and Osaka through cultural landmarks and traditional experiences.',
            },
            {
                id: 'japan-culture-3',
                name: 'Japan Grand Discovery',
                duration: '10 Days / 9 Nights',
                price: '₹1,59,999',
                description:
                    'Discover Japan’s historic destinations, beautiful architecture and unforgettable cultural experiences.',
            },
        ],
    },
];

export default worldwideDestinations;
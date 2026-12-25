// Connor's full stream VODs per finished edition, from the CDawgVODs YouTube
// playlists. A snapshot, since these editions are over: the data was read with
// `npm run cyclethon:vods` in the waymarks repo on 2026-12-25 and copied here.
// Titles are the YouTube titles with the trailing "| Cyclethon N Day N" removed.
// An entry with no day number is a bonus video that sits in the playlist.
export interface Vod {
  // Event day, or null for a bonus video.
  day: number | null;
  // As shown by YouTube, for example "8:45:08".
  duration: string;
  id: string;
  title: string;
}

export const EDITION_VODS: Record<number, Vod[]> = {
  2022: [
    {
      day: 1,
      duration: '7:49:44',
      id: 'pxXm_C8i1n0',
      title: 'Cycling 500 Miles Across Hokkaido With Abroad in Japan',
    },
    {
      day: 2,
      duration: '8:45:08',
      id: 'cBA6Pdnnnhs',
      title: 'Connor Fell Off His Bike (ft. Abroad in Japan)',
    },
    {
      day: 3,
      duration: '6:59:10',
      id: 'OteBEPtrfo4',
      title: 'Cycling to Asahikawa in the Rain (ft. Abroad in Japan)',
    },
    {
      day: 4,
      duration: '8:48:19',
      id: 'Jc0NTzrzD0U',
      title: 'We Raised $100,000 For Charity! (ft. Abroad in Japan)',
    },
    {
      day: 5,
      duration: '5:50:41',
      id: 'PP3Izy5yX6s',
      title: 'We Made It To Sapporo! (ft. Abroad in Japan)',
    },
    {
      day: 6,
      duration: '8:46:53',
      id: 'ItrDsHDk9m8',
      title: "Look Who's Joined Us! (ft. Abroad in Japan & PremierTwo)",
    },
    {
      day: 7,
      duration: '9:02:27',
      id: '_wGMQIpkCd4',
      title: 'The Toughest Day Yet! (ft. Abroad in Japan & PremierTwo)',
    },
    {
      day: 8,
      duration: '9:29:50',
      id: '0Z-1J_wZRBQ',
      title: 'THE FINAL DAY. We Raised $300K+ For Charity! (ft. Abroad in Japan & PremierTwo)',
    },
  ],
  2023: [
    {
      day: 1,
      duration: '8:54:50',
      id: 'Eyce25y4dqI',
      title: 'Cycling 100km+ Across Kyushu, Japan With Abroad in Japan!',
    },
    {
      day: 2,
      duration: '8:28:04',
      id: 'dme9M3qT-aM',
      title: 'Cycling to Nagasaki + Dutch Theme Park With Abroad in Japan!',
    },
    {
      day: 3,
      duration: '9:42:06',
      id: 'yJ5cJKbw7XM',
      title: 'Rough Day Cycling to Kumamoto + Riding Ferry ft. Abroad in Japan',
    },
    {
      day: 4,
      duration: '8:57:25',
      id: 'WU5gBjHRY0c',
      title: 'Falling Off Trying to Cycle 100km in Heavy Rain With Chris Broad',
    },
    {
      day: 5,
      duration: '8:00:32',
      id: 'qZEZEjjvGe0',
      title: 'Look Who Showed Up... ft. Abroad in Japan',
    },
    {
      day: 6,
      duration: '8:42:51',
      id: 'Jr6BI4F-h9A',
      title: 'Cycling Another 100km+ to Miyzaki With Chris (ft. Premier Two)',
    },
    {
      day: 7,
      duration: '8:04:32',
      id: 'CHCnQ_wVAn8',
      title: 'We Reached $300K Raised & 1MIL Twitch Followers! (ft. Chris & Premier Two)',
    },
    {
      day: 8,
      duration: '9:16:32',
      id: 'vsvdZUQksJw',
      title: 'Tough Day of Cycling Through Hills & Tunnels ft. Chris Broad & Premier Two',
    },
    {
      day: 9,
      duration: '10:32:47',
      id: 'hU-nIrFH-ns',
      title: '$550K RAISED! THE FINAL DAY OF CYCLETHON 2 (ft. Chris & Pete)',
    },
  ],
  2024: [
    {
      day: 1,
      duration: '8:32:42',
      id: 'KSo3t9BBm3w',
      title: 'Cycling 1200km Across Japan For 14 Days (ft. Abroad in Japan)',
    },
    {
      day: 2,
      duration: '9:05:48',
      id: '5QLDZYLn_4g',
      title: 'Cycling From Hofu to Iwakuni With Chris Broad!',
    },
    {
      day: 3,
      duration: '8:50:05',
      id: 'NtRXa2ENnlE',
      title: 'Garnt Joins Us For Rainy Cycling in Japan (ft. Abroad in Japan)',
    },
    {
      day: 4,
      duration: '6:33:50',
      id: 'IiARQOrAV9E',
      title: 'Quickest Day of Cycling So Far (ft. Gigguk & Abroad in Japan)',
    },
    {
      day: 5,
      duration: '8:48:09',
      id: 'WDYuWKc43l0',
      title: 'Pewdiepie Joins Us For Cycling In Japan (ft. Abroad in Japan)',
    },
    {
      day: 6,
      duration: '8:00:27',
      id: 'g1hNKF-_Ou8',
      title: 'Cycling to Himeji Castle With Pewdiepie & Abroad in Japan',
    },
    {
      day: 7,
      duration: '13:09:26',
      id: 'S7_rY4b00nY',
      title: 'Cycling to Osaka Station With Chris + Osaka Nightlife With Pete',
    },
    {
      day: 8,
      duration: '6:18:28',
      id: 'LdAa2FqkQEQ',
      title: 'Cycling to Nara Park ft. PremierTwo & Abroad in Japan',
    },
    {
      day: 9,
      duration: '8:26:32',
      id: 'esuwe9HJXOc',
      title: 'Tough Day of Cycling to Kameyama ft. Abroad in Japan, PremierTwo & Natsuki',
    },
    {
      day: 10,
      duration: '9:25:31',
      id: 'WU4ULz-5uHU',
      title: 'Going to Legoland & Cycling to Anjo (With Pete & Chris)',
    },
    {
      day: 11,
      duration: '8:45:39',
      id: '-G6WG3-PNt8',
      title: "Cycling to Sagisakanaka. Passed Cyclethon 2's Donation Record!",
    },
    {
      day: 12,
      duration: '8:47:00',
      id: 'I0CiD3sTxyc',
      title: 'Cycling To Okitsu With Abroad in Japan & PremierTwo',
    },
    {
      day: 13,
      duration: '9:49:31',
      id: 'yXH4U0golBs',
      title: 'The Most Painful Day of Cycling With Chris & Pete',
    },
    {
      day: 14,
      duration: '8:24:58',
      id: 'BzHJ4ZS-5ek',
      title: 'THE FINAL DAY OF CYCLING TO TOKYO TOWER!',
    },
    {
      day: null,
      duration: '30:01',
      id: '46h1ZRODzbs',
      title: 'CYCLETHON 3 ENDING IN 4K & NO CONNECTION ISSUES',
    },
  ],
  2025: [
    {
      day: 1,
      duration: '7:53:17',
      id: 'oM7tIdjlg3w',
      title: 'Cycling From Hokkaido to Tokyo With Abroad in Japan For 15 Days!',
    },
    {
      day: 2,
      duration: '7:36:35',
      id: 'ISX2xhB7UvE',
      title: 'Very Cold Cycling In Hokkaido With Abroad in Japan',
    },
    {
      day: 3,
      duration: '7:56:23',
      id: 'cwAUWv0S8KM',
      title: 'Pewdiepie Joins Us In Cycling Across Japan! To Urahoro Station.',
    },
    {
      day: 4,
      duration: '9:59:26',
      id: 'ZFBPABHQa3s',
      title: 'Windy Cycling With Pewdiepie & Abroad in Japan + Tubathon',
    },
    {
      day: 5,
      duration: '7:51:00',
      id: 'HqaxWqpEmMM',
      title: 'Robcdee Joins Us In Cycling Across Japan! + Horses & Slides',
    },
    {
      day: 6,
      duration: '7:48:23',
      id: 'mRoH435Odwg',
      title: 'Cycling to Hidaka With Robcdee & Abroad in Japan',
    },
    {
      day: 7,
      duration: '7:55:48',
      id: 'FM21Z71x_yw',
      title: 'Gigguk Joins Us In Cycling Across Japan. Clearing Hokkaido!',
    },
    { day: null, duration: '55:36', id: '1Vle14aGdDU', title: 'SHORT FERRY TOUR' },
    {
      day: 8,
      duration: '9:08:04',
      id: '1fS3P8J-NMk',
      title: 'Hachinohe to Ichinohe With Gigguk & Abroad in Japan',
    },
    {
      day: 9,
      duration: '10:46:44',
      id: 'DdfcudFgfSc',
      title: "Pete Joins to Cheer Us On & Celebrating Chris' Birthday!",
    },
    {
      day: 10,
      duration: '8:58:14',
      id: 'kmz6pQjkDqs',
      title: 'Cycling From Morioka to Ichinoseki + American World in Japan!',
    },
    {
      day: 11,
      duration: '8:20:30',
      id: 'uGC1rKxNMoY',
      title: 'Cycling From Ichinoseki to Sendai With Abroad in Japan!',
    },
    {
      day: 12,
      duration: '8:43:27',
      id: 'J3zELFzGce0',
      title: 'Cycling From Sendai to Nihonmatsu ft. Abroad in Japan & PremierTwo',
    },
    {
      day: 13,
      duration: '8:49:40',
      id: '7S-EcXbmgr0',
      title: 'Cycling to Nishi-Nasuno Station ft. Abroad in Japan & PremierTwo!',
    },
    {
      day: 14,
      duration: '9:40:23',
      id: 'BOwArGtdy08',
      title: 'Cycling to Koga Station ft. Ironmouse, Chris & Pete + Ashikaga Flower Park!',
    },
    {
      day: 15,
      duration: '8:39:53',
      id: 'M2qomU_lQf4',
      title: 'THE FINAL DAY OF CYCLING TO TOKYO!',
    },
  ],
};

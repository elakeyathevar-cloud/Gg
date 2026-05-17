import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse){
  // Placeholder webhook endpoint for Discord bot notifications (payments, role sync)
  if(req.method !== 'POST') return res.status(405).end()
  // TODO: verify signature, process invoice events
  console.log('Discord webhook payload', req.body)
  res.status(200).json({ok:true})
}

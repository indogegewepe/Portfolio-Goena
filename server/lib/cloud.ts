import { Firestore } from '@google-cloud/firestore'
import { S3Client } from '@aws-sdk/client-s3'
import { GoogleAuth, IdentityPoolClient } from 'google-auth-library'
import { getVercelOidcToken } from '@vercel/oidc'

// Only static, non-sensitive messages from this class may appear in server logs.
export class ContentConfigError extends Error {}

function cleanValue(value = '') {
  return value.trim().replace(/^(['"])([\s\S]*)\1$/, '$2').trim()
}

export function firestoreClient({ projectId, clientEmail, privateKey, authMode = 'key', audience }: {
  projectId: string
  clientEmail: string
  privateKey: string
  authMode?: string
  audience?: string
}) {
  projectId = cleanValue(projectId)
  authMode = cleanValue(authMode)
  clientEmail = cleanValue(clientEmail)
  audience = cleanValue(audience)
  privateKey = cleanValue(privateKey)
  if (process.env.FIRESTORE_EMULATOR_HOST) {
    if (!projectId.startsWith('demo-')) throw new ContentConfigError('Unexpected FIRESTORE_EMULATOR_HOST')
    return new Firestore({ projectId })
  }
  if (!projectId || projectId.startsWith('demo-')) throw new ContentConfigError('Missing or invalid NUXT_FIREBASE_PROJECT_ID')
  if (authMode === 'adc') return new Firestore({ projectId, preferRest: true })
  if (!clientEmail) throw new ContentConfigError('Missing Firebase client email')
  if (authMode === 'vercel') {
    if (privateKey) throw new ContentConfigError('Remove NUXT_FIREBASE_PRIVATE_KEY for Vercel OIDC')
    if (!/^[\w-]+@[\w-]+\.iam\.gserviceaccount\.com$/.test(clientEmail)) throw new ContentConfigError('Invalid NUXT_FIREBASE_CLIENT_EMAIL')
    if (!/^\/\/iam\.googleapis\.com\/projects\/\d+\/locations\/global\/workloadIdentityPools\/[\w-]+\/providers\/[\w-]+$/.test(audience)) {
      throw new ContentConfigError('Missing or invalid NUXT_FIREBASE_AUDIENCE')
    }
    const authClient = new IdentityPoolClient({
      audience,
      subject_token_type: 'urn:ietf:params:oauth:token-type:jwt',
      token_url: 'https://sts.googleapis.com/v1/token',
      service_account_impersonation_url: 'https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/' + clientEmail + ':generateAccessToken',
      subject_token_supplier: { getSubjectToken: () => getVercelOidcToken() },
      scopes: ['https://www.googleapis.com/auth/datastore']
    })
    return new Firestore({ projectId, preferRest: true, auth: new GoogleAuth({ projectId, authClient }) })
  }
  if (authMode !== 'key') throw new ContentConfigError('Unsupported Firebase auth mode')
  if (!privateKey) throw new ContentConfigError('Missing Firebase private key in key mode')
  return new Firestore({
    projectId,
    credentials: { client_email: clientEmail, private_key: privateKey.replace(/\\n/g, '\n') },
    preferRest: true
  })
}

export function storageClient({ accountId, accessKeyId, secretAccessKey }: {
  accountId: string
  accessKeyId: string
  secretAccessKey: string
}) {
  if (process.env.FIRESTORE_EMULATOR_HOST) {
    return new S3Client({
      endpoint: 'http://127.0.0.1:9198',
      region: 'auto',
      forcePathStyle: true,
      credentials: { accessKeyId: 'demo', secretAccessKey: 'demo' },
      requestChecksumCalculation: 'WHEN_REQUIRED'
    })
  }
  if (!/^[a-f0-9]{32}$/i.test(accountId) || !accessKeyId || !secretAccessKey) throw new Error('Missing R2 configuration')
  return new S3Client({
    endpoint: 'https://' + accountId + '.r2.cloudflarestorage.com',
    region: 'auto',
    credentials: { accessKeyId, secretAccessKey },
    requestChecksumCalculation: 'WHEN_REQUIRED',
    maxAttempts: 2
  })
}

export const imageTypes = { png: 'image/png', webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg' }
export function mediaType(key: string) {
  const match = /^(projects|articles)\/[a-z0-9-]+\/[a-f0-9]{64}\.(png|webp|jpe?g)$/.exec(key)
  return match && imageTypes[match[2] as keyof typeof imageTypes]
}

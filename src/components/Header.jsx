import { NavLink } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined'
import PublicOutlinedIcon from '@mui/icons-material/PublicOutlined'
import StarBorderIcon from '@mui/icons-material/StarBorder'
import useUtcClock from '../hooks/useUtcClock'
import { formatUtcDateTime } from '../utils/formatters'

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: <HomeOutlinedIcon fontSize="small" />, end: true },
  { to: '/map', label: 'Map', icon: <PublicOutlinedIcon fontSize="small" /> },
  { to: '/saved', label: 'Saved', icon: <StarBorderIcon fontSize="small" /> },
]

function Logo() {
  return (
    <Box
      sx={{
        width: 40,
        height: 40,
        bgcolor: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <svg width="28" height="28" viewBox="0 0 100 100" aria-hidden="true">
        <path
          d="M5 52h22l8-22 10 44 10-32 6 14 6-4h28"
          stroke="#C62828"
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Box>
  )
}

function Header() {
  const now = useUtcClock()

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: 'linear-gradient(135deg, #5A0F0F 0%, #7D1717 55%, #A51F1F 100%)',
        borderBottom: '4px solid',
        borderColor: 'primary.main',
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          width: '100%',
          mx: 'auto',
          px: { xs: 2, md: 3 },
          py: 2,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <Box
          component={NavLink}
          to="/"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            mr: 'auto',
            color: 'inherit',
            textDecoration: 'none',
          }}
        >
          <Logo />
          <Box>
            <Typography component="span" sx={{ display: 'block', fontSize: '1.25rem', fontWeight: 700 }}>
              Earthquake Monitor
            </Typography>
            <Typography component="span" sx={{ display: 'block', fontSize: '0.8rem', opacity: 0.85 }}>
              Recent earthquakes worldwide · USGS data
            </Typography>
          </Box>
        </Box>

        <Box
          component="nav"
          aria-label="Main navigation"
          sx={{
            display: 'flex',
            gap: 0.5,
            order: { xs: 3, md: 0 },
            width: { xs: '100%', md: 'auto' },
          }}
        >
          {NAV_ITEMS.map((item) => (
            <Box
              key={item.to}
              component={NavLink}
              to={item.to}
              end={item.end}
              sx={{
                flex: { xs: 1, md: 'none' },
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 0.75,
                px: 2,
                py: 1,
                color: 'inherit',
                textDecoration: 'none',
                fontWeight: 600,
                borderBottom: '3px solid transparent',
                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' },
                '&.active': { bgcolor: 'rgba(255, 255, 255, 0.15)', borderBottomColor: '#FFFFFF' },
                '&:focus-visible': { outline: '2px solid #FFFFFF', outlineOffset: 2 },
              }}
            >
              {item.icon}
              {item.label}
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            display: { xs: 'none', sm: 'block' },
            border: '1px solid rgba(255, 255, 255, 0.4)',
            px: 1.5,
            py: 0.75,
            textAlign: 'right',
          }}
        >
          <Typography component="span" sx={{ display: 'block', fontSize: '0.7rem', letterSpacing: 1, opacity: 0.85 }}>
            CURRENT TIME (UTC)
          </Typography>
          <Typography
            component="time"
            dateTime={now.toISOString()}
            sx={{ display: 'block', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}
          >
            {formatUtcDateTime(now)}
          </Typography>
        </Box>
      </Box>
    </AppBar>
  )
}

export default Header
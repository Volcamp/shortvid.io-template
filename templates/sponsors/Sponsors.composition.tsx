import React from 'react';
import {Composition, Folder, staticFile} from 'remotion';

import {SHORTVID_ASSET_PATHS, SHORTVID_COLORS} from 'shortvid.io/remotion/theme';
import {LayerSchema} from './type';

import Sponsor from './Sponsor'

export const SponsorComposition = () => {

	return (
		<Folder name="VolcampSponsor">
			<Composition
				width={1200}
				height={1200}
				id="VolcampSponsorGif"
				schema={LayerSchema}
				fps={30}
				durationInFrames={300}
				component={Sponsor}
				defaultProps={{
					level: 'gold',
					logoUrl: 'https://www.volcamp.io/asset/images/logo/michelin.png'
				}}
			/>
		</Folder>
	);
};
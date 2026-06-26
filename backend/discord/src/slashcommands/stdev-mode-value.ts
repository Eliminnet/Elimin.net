import {
	ApplicationIntegrationType,
	ChatInputCommandInteraction,
	EmbedBuilder,
	InteractionContextType,
	SlashCommandBuilder,
} from "discord.js";
import { User } from "../api/types";
import { getUser } from "../api/getUser";
import { setDefaults, setUser } from "../shared/embed";
import { Gamemode, GAMEMODES } from "../types";
import { calcStdev } from "../shared/utils/calcStdev";

export default {
	data: new SlashCommandBuilder()
		.setName("stdev-mode-value")
		.setDescription("Calculate how much spp you gain per 1pp in each mode")
		.setIntegrationTypes([
			ApplicationIntegrationType.UserInstall,
			ApplicationIntegrationType.GuildInstall,
		])
		.setContexts([
			InteractionContextType.Guild,
			InteractionContextType.BotDM,
			InteractionContextType.PrivateChannel,
		])
		.addStringOption((option) =>
			option
				.setName("user")
				.setDescription("Username or ID of the player")
				.setRequired(true),
		),

	async execute(interaction: ChatInputCommandInteraction) {
		const user = interaction.options.getString("user", true);

		const apiUser: User = await getUser(user);

		const embed = setUser(
			setDefaults(new EmbedBuilder(), interaction.commandName),
			apiUser,
		);
		const ppValues = GAMEMODES.map((mode) => apiUser.ranks[mode].pp);
		const stdevPP = calcStdev(ppValues);
		let newStdev: Map<Gamemode, number> = new Map();

		for (let i = 0; i < GAMEMODES.length; i++) {
			const newPPValues = [...ppValues];
			newPPValues[i] = newPPValues[i] + 1;
			newStdev.set(GAMEMODES[i], calcStdev(newPPValues) - stdevPP);
		}

		embed.addFields(
			{
				name: "Modes",
				value: `<:osu:1507987966759276584> Standard:
					<:taiko:1507987964641415178> Taiko:
					<:catch:1507987968596639815> Catch:
					<:mania:1507987965308047401> Mania:
				`,
				inline: true,
			},
			{
				name: "\u200B",
				value: GAMEMODES.map(
					(mode) => newStdev.get(mode)!.toFixed(2) + " spp",
				).join("\n"),
				inline: true,
			},
		);

		interaction.reply({ embeds: [embed] });
	},
};

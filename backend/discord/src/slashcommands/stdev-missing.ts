import {
	ApplicationIntegrationType,
	ChatInputCommandInteraction,
	EmbedBuilder,
	InteractionContextType,
	SlashCommandBuilder,
} from "discord.js";
import { getUser } from "../api/getUser";
import { User } from "../api/types";
import { setDefaults, setUser } from "../shared/embed";

export default {
	data: new SlashCommandBuilder()
		.setName("stdev-missing")
		.setDescription(
			"Calculate how much PP you would need in each mode to reach a spp goal",
		)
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
		)
		.addIntegerOption((option) =>
			option
				.setName("goal")
				.setDescription("Amount of standard deviated pp you are aiming for")
				.setRequired(true),
		),

	async execute(interaction: ChatInputCommandInteraction) {
		const user = interaction.options.getString("user", true);

		const apiUser: User = await getUser(user);

		const embed = setUser(
			setDefaults(new EmbedBuilder(), interaction.commandName),
			apiUser,
		);

		
	},
};
